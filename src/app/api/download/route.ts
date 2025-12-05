import { NextRequest, NextResponse } from 'next/server';

interface TikTokResponse {
  video_url: string;
  title: string;
  author: string;
  thumbnail: string;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { success: false, error: 'URL is required' },
      { status: 400 }
    );
  }

  try {
    console.log('Processing TikTok URL:', url);
    
    // Try multiple reliable TikTok download APIs
    const apis = [
      {
        name: 'TikMate API',
        url: `https://tikmate.online/api/ajaxSearch?url=${encodeURIComponent(url)}`
      },
      {
        name: 'TikWM API',
        url: `https://tikwm.com/api/?url=${encodeURIComponent(url)}&hd=1`
      },
      {
        name: 'SnapTik API',
        url: `https://snaptik.app/abc?url=${encodeURIComponent(url)}`
      },
      {
        name: 'TikSave API',
        url: `https://tiksaver.io/api/download?url=${encodeURIComponent(url)}`
      },
      {
        name: 'Original API',
        url: `https://api-faa.my.id/faa/tiktok?url=${encodeURIComponent(url)}`
      }
    ];

    for (const api of apis) {
      try {
        console.log(`Trying ${api.name}:`, api.url);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 20000); // 20 second timeout
        
        const response = await fetch(api.url, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json, text/plain, */*',
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept-Encoding': 'gzip, deflate, br',
            'Origin': 'https://www.tiktok.com',
            'Referer': 'https://www.tiktok.com/',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'cross-site'
          },
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        console.log(`${api.name} response status:`, response.status);

        if (!response.ok) {
          console.log(`${api.name} failed with status: ${response.status}`);
          continue;
        }

        const text = await response.text();
        console.log(`${api.name} raw response length:`, text.length);
        console.log(`${api.name} raw response (first 300 chars):`, text.substring(0, 300));

        let data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          console.log(`${api.name} returned non-JSON response`);
          continue;
        }

        console.log(`${api.name} parsed data keys:`, Object.keys(data));

        // Handle TikWM API response format
        if (data.code === 0 && data.data) {
          const videoData = {
            video_url: data.data.play || data.data.wmplay || data.data.hdplay,
            title: data.data.title || data.data.desc,
            author: data.data.author?.nickname || data.data.author?.unique_id || data.data.author?.name,
            thumbnail: data.data.cover || data.data.origin_cover || data.data.thumbnail
          };

          if (videoData.video_url) {
            const result: TikTokResponse = {
              video_url: videoData.video_url,
              title: videoData.title || 'TikTok Video',
              author: videoData.author || 'Unknown',
              thumbnail: videoData.thumbnail || ''
            };

            console.log('Success with TikWM! Result:', result);

            return NextResponse.json({
              success: true,
              data: result,
              api: api.name
            });
          }
        }

        // Handle TikMate API response format
        if (data.status === 'success' && data.data) {
          const videoData = {
            video_url: data.data.video_url || data.data.download_url,
            title: data.data.title || data.data.caption,
            author: data.data.author || data.data.username,
            thumbnail: data.data.thumbnail || data.data.cover
          };

          if (videoData.video_url) {
            const result: TikTokResponse = {
              video_url: videoData.video_url,
              title: videoData.title || 'TikTok Video',
              author: videoData.author || 'Unknown',
              thumbnail: videoData.thumbnail || ''
            };

            console.log('Success with TikMate! Result:', result);

            return NextResponse.json({
              success: true,
              data: result,
              api: api.name
            });
          }
        }

        // Handle SnapTik API response format
        if (data.success && data.data) {
          const videoData = {
            video_url: data.data.video_url || data.data.download_url || data.data.url,
            title: data.data.title || data.data.description,
            author: data.data.author || data.data.username,
            thumbnail: data.data.thumbnail || data.data.cover
          };

          if (videoData.video_url) {
            const result: TikTokResponse = {
              video_url: videoData.video_url,
              title: videoData.title || 'TikTok Video',
              author: videoData.author || 'Unknown',
              thumbnail: videoData.thumbnail || ''
            };

            console.log('Success with SnapTik! Result:', result);

            return NextResponse.json({
              success: true,
              data: result,
              api: api.name
            });
          }
        }

        // Handle original API response format
        if (data.video_url || (data.data && data.data.video_url)) {
          const videoData = data.data || data;
          
          const result: TikTokResponse = {
            video_url: videoData.video_url,
            title: videoData.title || videoData.description || 'TikTok Video',
            author: videoData.author || videoData.username || 'Unknown',
            thumbnail: videoData.thumbnail || videoData.cover || ''
          };

          console.log('Success with original API! Result:', result);

          return NextResponse.json({
            success: true,
            data: result,
            api: api.name
          });
        }

        // Try other possible formats
        if (data.success && data.data) {
          const videoData = data.data;
          if (videoData.video_url || videoData.download_url) {
            const result: TikTokResponse = {
              video_url: videoData.video_url || videoData.download_url,
              title: videoData.title || 'TikTok Video',
              author: videoData.author || 'Unknown',
              thumbnail: videoData.thumbnail || ''
            };

            console.log('Success with alternative format! Result:', result);

            return NextResponse.json({
              success: true,
              data: result,
              api: api.name
            });
          }
        }

      } catch (error) {
        console.error(`Error with ${api.name}:`, error.message);
        continue;
      }
    }

    // If all APIs fail, provide detailed error information
    return NextResponse.json({
      success: false,
      error: 'Unable to download video from this URL. This could be because:',
      reasons: [
        'The video is private or has been deleted',
        'The video URL is incorrect or malformed',
        'The video has download restrictions',
        'The service is temporarily unavailable',
        'The video is from a restricted region',
        'The short URL has expired'
      ],
      suggestions: [
        'Make sure the TikTok video is public',
        'Double-check the video URL',
        'Try a different TikTok video',
        'Copy the URL directly from the TikTok app',
        'Use the full URL instead of the short URL'
      ],
      testedApis: apis.map(api => api.name),
      originalUrl: url
    });

  } catch (error) {
    console.error('TikTok download error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'An unexpected error occurred while processing your request.',
      details: error.message
    }, { status: 500 });
  }
}
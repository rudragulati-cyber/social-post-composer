export const PLATFORM_LIMITS = {
  twitter: { maxChars: 280, label: 'Twitter / X' },
  instagram: { maxChars: 2200, label: 'Instagram' },
  facebook: { maxChars: 5000, label: 'Facebook' },
  linkedin: { maxChars: 3000, label: 'LinkedIn' }
};

export function validatePost(text = '', mediaFiles = []) {
  const results = {};
  
  // Extract hashtags
  const hashtagRegex = /#[a-zA-Z0-9_]+/g;
  const hashtags = text.match(hashtagRegex) || [];
  const uniqueHashtags = [...new Set(hashtags)];
  
  // Check for links
  const urlRegex = /(https?:\/\/[^\s]+)/gi;
  const hasLinks = urlRegex.test(text);

  // Character counts
  const charCount = text.length;

  // 1. Twitter / X Validation
  {
    const errors = [];
    const warnings = [];
    const maxChars = PLATFORM_LIMITS.twitter.maxChars;

    if (charCount > maxChars) {
      errors.push(`Exceeds character limit of ${maxChars} (current: ${charCount}).`);
    }

    const videoCount = mediaFiles.filter(m => m.type === 'video').length;
    const imageCount = mediaFiles.filter(m => m.type === 'image').length;

    if (mediaFiles.length > 4) {
      errors.push('Twitter allows a maximum of 4 media attachments.');
    } else if (videoCount > 1) {
      errors.push('Twitter allows a maximum of 1 video per post.');
    } else if (videoCount === 1 && imageCount > 0) {
      errors.push('Twitter does not support mixing images and videos.');
    }

    if (charCount > 0) {
      if (uniqueHashtags.length === 0) {
        warnings.push('Add at least one hashtag (#) to increase reach.');
      } else if (uniqueHashtags.length > 3) {
        warnings.push('Using more than 3 hashtags may look spammy on Twitter.');
      }
      if (!hasLinks && mediaFiles.length === 0) {
        warnings.push('Adding a link or image significantly boosts engagement.');
      }
    }

    results.twitter = {
      valid: errors.length === 0,
      errors,
      warnings,
      charCount,
      maxChars
    };
  }

  // 2. Instagram Validation
  {
    const errors = [];
    const warnings = [];
    const maxChars = PLATFORM_LIMITS.instagram.maxChars;

    if (charCount > maxChars) {
      errors.push(`Exceeds character limit of ${maxChars} (current: ${charCount}).`);
    }

    if (mediaFiles.length === 0) {
      errors.push('Instagram requires at least 1 image or video.');
    } else if (mediaFiles.length > 10) {
      errors.push('Instagram allows a maximum of 10 images/videos (Carousel).');
    }

    if (uniqueHashtags.length > 30) {
      errors.push('Instagram allows a maximum of 30 hashtags.');
    }

    if (hasLinks) {
      warnings.push('Links in Instagram captions are not clickable. Consider using "Link in Bio".');
    }
    if (charCount > 0 && uniqueHashtags.length < 5) {
      warnings.push('Instagram posts perform best with 5-15 hashtags.');
    }

    results.instagram = {
      valid: errors.length === 0,
      errors,
      warnings,
      charCount,
      maxChars
    };
  }

  // 3. Facebook Validation
  {
    const errors = [];
    const warnings = [];
    const maxChars = PLATFORM_LIMITS.facebook.maxChars;

    if (charCount > maxChars) {
      errors.push(`Exceeds character limit of ${maxChars} (current: ${charCount}).`);
    }

    if (mediaFiles.length > 10) {
      errors.push('Facebook allows a maximum of 10 media attachments.');
    }

    if (charCount > 250) {
      warnings.push('Short posts (< 250 characters) receive higher engagement on Facebook.');
    }

    results.facebook = {
      valid: errors.length === 0,
      errors,
      warnings,
      charCount,
      maxChars
    };
  }

  // 4. LinkedIn Validation
  {
    const errors = [];
    const warnings = [];
    const maxChars = PLATFORM_LIMITS.linkedin.maxChars;

    if (charCount > maxChars) {
      errors.push(`Exceeds character limit of ${maxChars} (current: ${charCount}).`);
    }

    if (mediaFiles.length > 9) {
      errors.push('LinkedIn allows a maximum of 9 media attachments.');
    }

    if (charCount > 0) {
      if (charCount < 50) {
        warnings.push('LinkedIn posts perform better when they provide more context (at least 50 chars).');
      }
      if (uniqueHashtags.length === 0) {
        warnings.push('Add 3-5 relevant professional hashtags (e.g. #networking, #growth) for discovery.');
      } else if (uniqueHashtags.length > 5) {
        warnings.push('For professional reach, 3-5 hashtags is optimal on LinkedIn.');
      }
    }

    results.linkedin = {
      valid: errors.length === 0,
      errors,
      warnings,
      charCount,
      maxChars
    };
  }

  return results;
}

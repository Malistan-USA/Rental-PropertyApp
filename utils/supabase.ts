
import { createClient } from '@supabase/supabase-js';


const bucket = 'home-away';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export const uploadImage = async (image: File) => {

    const extension = image.name.split('.').pop();
    const newName = `${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage.from(bucket).upload(newName, image, { cacheControl: '3600' });

    if (error) throw new Error(`Image upload failed: ${error.message}`);

    return supabase.storage.from(bucket).getPublicUrl(newName).data.publicUrl;

}
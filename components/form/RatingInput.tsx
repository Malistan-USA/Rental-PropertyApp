
import { Label } from '../ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select';

const ratings = ['5', '4', '3', '2', '1'];

function RatingInput({ name, labelText }: { name: string; labelText?: string }) {
    return (
        <div className='mb-2 max-w-xs'>
            <Label htmlFor={name} className='capitalize'>
                {labelText || name}
            </Label>
            <Select name={name} defaultValue={ratings[0]} required>
                <SelectTrigger id={name}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {ratings.map((rating) => (
                        <SelectItem key={rating} value={rating}>
                            {rating}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}

export default RatingInput;
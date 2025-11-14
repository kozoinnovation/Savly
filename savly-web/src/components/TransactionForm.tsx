"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'sonner';
import { CalendarIcon, Upload, X, ShoppingCart, Utensils, Car, Home as HomeIcon, Heart, Shirt, Smartphone, Plane, GraduationCap, Briefcase } from 'lucide-react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

type TransactionFormData = {
  amount: number;
  category: string;
  date: Date;
  description: string;
  type: 'expense' | 'income';
};

type TransactionFormProps = {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: TransactionFormData & { receiptUrl?: string }) => void;
};

const categories = [
  { value: 'food', label: '食費', icon: Utensils },
  { value: 'transport', label: '交通費', icon: Car },
  { value: 'housing', label: '住居費', icon: HomeIcon },
  { value: 'utilities', label: '光熱費', icon: Smartphone },
  { value: 'healthcare', label: '医療費', icon: Heart },
  { value: 'clothing', label: '衣料品', icon: Shirt },
  { value: 'entertainment', label: '娯楽', icon: Plane },
  { value: 'education', label: '教育', icon: GraduationCap },
  { value: 'shopping', label: '買い物', icon: ShoppingCart },
  { value: 'other', label: 'その他', icon: Briefcase },
];

export default function TransactionForm({ open, onClose, onSubmit }: TransactionFormProps) {
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<TransactionFormData>({
    defaultValues: {
      date: new Date(),
      type: 'expense',
    },
  });

  const handleFormSubmit = async (data: TransactionFormData) => {
    let receiptUrl: string | undefined;

    // Image compression and upload logic will be implemented by user
    if (receiptFile) {
      console.log('Uploading receipt:', receiptFile.name);
      // Simulate upload
      receiptUrl = 'https://storage.example.com/receipts/...';
    }

    if (onSubmit) {
      onSubmit({ ...data, receiptUrl });
    }

    toast.success('取引を保存しました');
    reset();
    setReceiptPreview(null);
    setReceiptFile(null);
    onClose();
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('画像ファイルを選択してください');
      return;
    }

    setReceiptFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setReceiptPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeReceipt = () => {
    setReceiptPreview(null);
    setReceiptFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>取引を追加</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">種別</Label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="expense">支出</SelectItem>
                    <SelectItem value="income">収入</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">金額</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                ¥
              </span>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                className="pl-8"
                {...register('amount', {
                  required: '金額は必須です',
                  min: { value: 0, message: '0以上の値を入力してください' },
                })}
              />
            </div>
            {errors.amount && (
              <p className="text-destructive text-sm">{errors.amount.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">カテゴリ</Label>
            <Controller
              name="category"
              control={control}
              rules={{ required: 'カテゴリは必須です' }}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="カテゴリを選択" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <SelectItem key={cat.value} value={cat.value}>
                          <div className="flex items-center">
                            <Icon className="mr-2 h-4 w-4" />
                            {cat.label}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.category && (
              <p className="text-destructive text-sm">{errors.category.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>日付</Label>
            <Controller
              name="date"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(field.value, 'PPP', { locale: ja }) : '日付を選択'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      locale={ja}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">メモ（任意）</Label>
            <Textarea
              id="description"
              placeholder="メモを入力..."
              rows={3}
              {...register('description')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="receipt">レシート（任意）</Label>
            {receiptPreview ? (
              <div className="relative">
                <img
                  src={receiptPreview}
                  alt="Receipt preview"
                  className="w-full h-48 object-cover rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={removeReceipt}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-border rounded-md p-8 text-center">
                <label htmlFor="receipt" className="cursor-pointer">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    クリックして画像をアップロード
                  </p>
                  <Input
                    id="receipt"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleReceiptUpload}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              キャンセル
            </Button>
            <Button type="submit" className="flex-1">
              保存
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}



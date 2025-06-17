
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Copy, QrCode, Send, Plus, Wallet, Settings, Zap, TrendingUp, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [balance, setBalance] = useState(125000);
  const [showBalance, setShowBalance] = useState(true);
  const [walletName, setWalletName] = useState("My Lightning Wallet");
  const { toast } = useToast();

  const formatSats = (sats: number) => {
    return new Intl.NumberFormat().format(sats);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Address copied to clipboard",
    });
  };

  const transactions = [
    { id: 1, type: "receive", amount: 50000, description: "Payment received", time: "2 minutes ago", status: "confirmed" },
    { id: 2, type: "send", amount: -25000, description: "Coffee payment", time: "1 hour ago", status: "confirmed" },
    { id: 3, type: "receive", amount: 100000, description: "Invoice payment", time: "3 hours ago", status: "confirmed" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">LNBits</h1>
                <p className="text-sm text-gray-600">Lightning Network Wallet</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Wallet className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Balance Card */}
        <Card className="mb-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white/90 text-sm font-medium">Total Balance</CardTitle>
                <div className="flex items-center space-x-2 mt-2">
                  <CardDescription className="text-3xl font-bold text-white">
                    {showBalance ? `${formatSats(balance)} sats` : "••••••••"}
                  </CardDescription>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white hover:bg-white/20"
                  >
                    {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-sm">≈ ${(balance * 0.00043).toFixed(2)} USD</p>
                <Badge variant="secondary" className="bg-white/20 text-white border-0 mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +2.3%
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <QrCode className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-1">Receive</h3>
              <p className="text-sm text-gray-600">Generate invoice or QR code</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-1">Send</h3>
              <p className="text-sm text-gray-600">Pay invoice or send sats</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-1">Extensions</h3>
              <p className="text-sm text-gray-600">Manage apps & plugins</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="send">Send Payment</TabsTrigger>
            <TabsTrigger value="receive">Receive Payment</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your latest lightning payments and receipts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          tx.type === 'receive' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {tx.type === 'receive' ? 
                            <TrendingUp className="w-5 h-5 text-green-600" /> : 
                            <Send className="w-5 h-5 text-red-600" />
                          }
                        </div>
                        <div>
                          <p className="font-medium">{tx.description}</p>
                          <p className="text-sm text-gray-600">{tx.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          tx.type === 'receive' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {tx.type === 'receive' ? '+' : ''}{formatSats(tx.amount)} sats
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {tx.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="send">
            <Card>
              <CardHeader>
                <CardTitle>Send Payment</CardTitle>
                <CardDescription>Pay a Lightning invoice or send to an address</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="invoice">Lightning Invoice or Address</Label>
                  <Input
                    id="invoice"
                    placeholder="lnbc1000n1..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="amount">Amount (sats)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="1000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="memo">Memo (optional)</Label>
                  <Input
                    id="memo"
                    placeholder="Coffee payment"
                    className="mt-1"
                  />
                </div>
                <Button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
                  <Send className="w-4 h-4 mr-2" />
                  Send Payment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="receive">
            <Card>
              <CardHeader>
                <CardTitle>Receive Payment</CardTitle>
                <CardDescription>Generate an invoice or show your wallet address</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="receive-amount">Amount (sats)</Label>
                  <Input
                    id="receive-amount"
                    type="number"
                    placeholder="1000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="receive-memo">Description</Label>
                  <Input
                    id="receive-memo"
                    placeholder="Payment for services"
                    className="mt-1"
                  />
                </div>
                <Separator />
                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                    <QrCode className="w-4 h-4 mr-2" />
                    Generate Invoice
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Input
                      value="lnbc1000n1pjqxk6xqqkgstqkg..."
                      readOnly
                      className="font-mono text-xs"
                    />
                    <Button
                      variant="outline"
                      onClick={() => copyToClipboard("lnbc1000n1pjqxk6xqqkgstqkg...")}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;

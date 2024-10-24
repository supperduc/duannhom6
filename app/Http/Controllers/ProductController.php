<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    private $view;
    public function __construct()
    {
        $this->view = [];
    }
    public function index()
    {
        $objPro = new Product();
        $this->view['listPro'] = $objPro->loadListProduct();
        return view('product.index',$this->view);

    }
    public function create()
    {
        return view('product.create',$this->view);
    }
    private function uploadFile($file){
        $fileName = time().'_'.$file->getClientOriginalName();
        return $file->storeAs('image_products',$fileName,'public');
    }
    public function store(StoreProductRequest $request)
    {
        $data= $request->except('image');
        if($request->hasFile('image') && $request->file('image')->isValid()){
            $data['image'] = $this->uploadFile($request->file('image'));
        }
        $objPro = new Product();
        $res = $objPro->insertDataProduct($data);
        if($res){
            return redirect()->back()->with('success',"Sản phẩm thêm thành công");
        }else{
            return redirect()->back()->with('error',"Sản phẩm không thêm thành công");
        }
    }
    public function show(string $id)
    {

    }
    public function edit(int $id)
    {
        $objPro = new Product();
        $this->view['idPro']=$objPro->loadIdProduct($id);
        return view('product.edit',$this->view);
    }

    public function update(UpdateProductRequest $request, int $id)
    {
        $objPro = new Product();
        $idCheck = $objPro->loadIdProduct($id);
        if($idCheck){
            $data=$request->except('image');
            if($request->hasFile('image') && $request->file('image')->isValid()){
                $data['image']=$this->uploadFile($request->file('image'));
                $imageOld= $idCheck->image;
            }else{
                $data['image'] = $idCheck->image;
            }
            $res = $objPro->updateDataProduct($data,$id);
            if($res){
                if ($request->hasFile('image') && Storage::disk('public')->exists($idCheck->image)){
                    Storage::disk('public')->delete($imageOld);
                }
                return redirect()->back()->with('success','Chỉnh sửa thành công');
            }else{
                return redirect()->back()->with('error','Chỉnh sửa không thành công');
            }
        }else{
            return redirect()->back()->with('error','Không tìm thấy id');
        }
    }
    public function destroy(string $id)
    {
        $objPro = new Product();
        $idCheck = $objPro->loadIdProduct($id);
        $imageOld = $idCheck->image;
        if($idCheck){
            $res = $objPro->deleteDataProduct($id);
            if($res){
                if(Storage::disk('public')->exists($imageOld)){
                    Storage::disk('public')->delete($imageOld);
                }
                return redirect()->back()->with('success','Xóa thông tin thành công');
            }else{
                return redirect()->back()->with('error','Xóa thông tin không thành công');
            }
        }else{
            return redirect()->back()->with('error','Không tìm thấy id');
        }
    }
}

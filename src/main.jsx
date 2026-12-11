import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, ShoppingBag, Heart, UserRound, Store, Plus, Menu, X, ArrowRight, BookOpen, Laptop, Utensils, Shirt, Wrench, Grid2X2, LogOut, Package, Globe2, ChevronDown, SlidersHorizontal, ShieldCheck, MessageCircle, ImagePlus } from 'lucide-react'
import { supabase } from './lib/supabase'
import './styles.css'

const copy = {
  en: {
    campus:'THE CAMPUS MARKETPLACE', hero:'Everything on campus.\nAll in one place.', heroSub:'Discover student essentials, food, services and great finds from the DAUST community.',
    search:'Search products, food, books...', explore:'Explore the marketplace', categories:'Shop by category', featured:'Fresh finds for campus life',
    all:'All items', books:'Books & Study Supplies', electronics:'Electronics', clothing:'Clothing & Accessories', food:'Food & Drinks', services:'Services', other:'Other',
    signIn:'Sign in', signUp:'Create account', signOut:'Sign out', email:'Email address', password:'Password', fullName:'Full name', phone:'Phone number (required)',
    join:'Join the campus marketplace', welcome:'Welcome back', create:'Create your free account to get started.',
    noProducts:'No products yet', noProductsSub:'Be the first to list something for the DAUST community.',
    vendor:'Become a seller', vendorSub:'Have something to sell? Open your campus shop.', apply:'Apply to become a vendor', storeName:'Store name',
    vendorType:'Seller type', studentVendor:'Student seller', cafeteria:'Cafeteria', description:'Short description', submit:'Send application',
    dashboard:'Seller dashboard', sellerOverview:'Store overview', totalProducts:'Total products', liveProducts:'Published', awaitingReview:'Awaiting review', rejectedProducts:'Rejected', totalStock:'Units in stock', openSellerDashboard:'Open seller dashboard', addProduct:'Add a product', productTitle:'Product title', productDesc:'Description', price:'Price (FCFA)', stock:'Available quantity', category:'Category',
    publish:'Submit for review', pending:'Pending approval', approved:'Approved', rejected:'Rejected', cart:'Your basket', emptyCart:'Your basket is empty.',
    add:'Add to basket', added:'Added to basket', remove:'Remove', subtotal:'Subtotal', checkout:'Checkout', checkoutNote:'Choose a payment method for each seller. Your order will be sent to the seller for payment confirmation.',
    choosePayment:'Choose payment method', paymentInstructions:'Payment instructions', yesPaid:'Yes, I paid', notYet:'Not yet', placeOrders:'Continue to payment', paymentPrompt:'Send the payment to the seller using the details below, then confirm whether you have paid.', waitingSeller:'Thank you for your confidence! Please wait for the seller to confirm your payment.', awaitingPayment:'Waiting for your payment', awaitingSeller:'Waiting for seller confirmation', paymentReceived:'Payment received', chooseCompanyThanks:'Thank you for choosing', sellerOrders:'Customer orders', confirmReceived:'Confirm payment received', noOrders:'No orders yet.',
    favorites:'Saved items', signInFav:'Sign in to save products.', loading:'Loading marketplace…', error:'Something went wrong. Please try again.',
    authRequired:'Please sign in first.', success:'Your request was sent successfully.', close:'Close', viewShop:'Browse products', campusOnly:'Made for the DAUST community',
    productPending:'Your product was submitted and is waiting for review.', vendorPending:'Your seller application is waiting for admin approval.',
    noVendor:'You do not have a seller account yet.', status:'Status', myProducts:'My products', menu:'Menu', language:'Language', emptySearch:'No matches. Try another search.',
    authHint:'If email confirmation is enabled, check your inbox before signing in.', phoneDuplicate:'This phone number is already linked to an account. Please use another number.', invalidPhone:'Enter a valid phone number with country code, or a valid Senegal number.', passwordRule:'Use at least 8 characters. Letters, numbers and symbols are allowed.', emailLimit:'Supabase has temporarily limited confirmation emails. Please wait before trying again.', invalidEmail:'Enter a valid email address, for example name@gmail.com.', authNetwork:'Unable to reach the sign-in service. Check your connection and try again.', loginTab:'Sign in', registerTab:'Create account', adminPanel:'Admin review', reviewQueue:'Review submissions', pendingVendors:'Seller applications', pendingProducts:'Products awaiting review', approve:'Approve', reject:'Reject', noPending:'Nothing is waiting for review.', vendorApproved:'Seller approved.', productPublished:'Product published.', actionFailed:'Could not complete that action.', outOfStock:'Out of stock', orderPending:'New order', orderConfirmed:'Confirmed', orderPreparing:'Preparing', orderReady:'Ready for collection', orderShipped:'Shipped', orderCompleted:'Completed', orderCancelled:'Cancelled', acceptOrder:'Accept order', declineOrder:'Decline', startPreparing:'Start preparing', markReady:'Ready for collection', markShipped:'Mark as shipped', cancelOrder:'Cancel order', confirmDelivery:'Confirm received', paymentLabel:'Payment', contactSeller:'Message seller', marketplaceMessages:'Marketplace messages', inbox:'Inbox', noConversations:'No conversations yet. Open a product and contact its seller.', writeMessage:'Write a message…', sendMessage:'Send message', reviewPurchase:'Review purchase', leaveReview:'Leave a review', rating:'Rating', reviewText:'Your review (optional)', reportProblem:'Report a problem', dispute:'Order dispute', disputeReason:'Reason', details:'Details', sendReport:'Send report', noDisputes:'No reports submitted.', disputeOpen:'Open', disputeReview:'Under review', disputeResolved:'Resolved', disputeRejected:'Rejected', adminResponse:'Administrator response', saveResolution:'Save decision', reasonNotReceived:'Order not received', reasonWrongItem:'Wrong item', reasonDamaged:'Item damaged', reasonPayment:'Payment issue', reasonUnresponsive:'Other party unresponsive', reasonBuyer:'Buyer issue', reasonOther:'Other'
  },
  fr: {
    campus:'LA MARKETPLACE DU CAMPUS', hero:'Tout le campus.\nAu même endroit.', heroSub:'Découvrez fournitures, repas, services et bonnes affaires proposés par la communauté DAUST.',
    search:'Rechercher produits, repas, livres...', explore:'Explorer la marketplace', categories:'Acheter par catégorie', featured:'Les nouveautés du campus',
    all:'Tout', books:'Livres et fournitures', electronics:'Électronique', clothing:'Vêtements et accessoires', food:'Repas et boissons', services:'Services', other:'Autres',
    signIn:'Connexion', signUp:'Créer un compte', signOut:'Déconnexion', email:'Adresse e-mail', password:'Mot de passe', fullName:'Nom complet', phone:'Téléphone (obligatoire)',
    join:'Rejoignez la marketplace', welcome:'Bon retour', create:'Créez votre compte gratuit pour commencer.',
    noProducts:'Aucun produit pour le moment', noProductsSub:'Soyez le premier à proposer un article à la communauté DAUST.',
    vendor:'Devenir vendeur', vendorSub:'Vous avez quelque chose à vendre ? Ouvrez votre boutique sur le campus.', apply:'Demander un compte vendeur', storeName:'Nom de la boutique',
    vendorType:'Type de vendeur', studentVendor:'Vendeur étudiant', cafeteria:'Restaurant / Cafétéria', description:'Petite description', submit:'Envoyer la demande',
    dashboard:'Espace vendeur', sellerOverview:'Vue de la boutique', totalProducts:'Total des produits', liveProducts:'Publiés', awaitingReview:'En attente', rejectedProducts:'Refusés', totalStock:'Unités en stock', openSellerDashboard:'Ouvrir l’espace vendeur', addProduct:'Ajouter un produit', productTitle:'Nom du produit', productDesc:'Description', price:'Prix (FCFA)', stock:'Quantité disponible', category:'Catégorie',
    publish:'Envoyer pour validation', pending:'En attente', approved:'Approuvé', rejected:'Refusé', cart:'Votre panier', emptyCart:'Votre panier est vide.',
    add:'Ajouter au panier', added:'Ajouté au panier', remove:'Retirer', subtotal:'Sous-total', checkout:'Commander', checkoutNote:'Choisissez un moyen de paiement pour chaque vendeur. Votre commande sera envoyée au vendeur pour confirmation.',
    choosePayment:'Choisir le moyen de paiement', paymentInstructions:'Instructions de paiement', yesPaid:'Oui, j’ai payé', notYet:'Pas encore', placeOrders:'Continuer vers le paiement', paymentPrompt:'Effectuez le paiement au vendeur avec les coordonnées ci-dessous, puis confirmez si vous avez payé.', waitingSeller:'Merci pour votre confiance ! Veuillez patienter pendant que le vendeur confirme votre paiement.', awaitingPayment:'En attente de votre paiement', awaitingSeller:'En attente de la confirmation du vendeur', paymentReceived:'Paiement reçu', chooseCompanyThanks:'Merci d’avoir choisi', sellerOrders:'Commandes des clients', confirmReceived:'Confirmer la réception du paiement', noOrders:'Aucune commande pour le moment.',
    favorites:'Articles enregistrés', signInFav:'Connectez-vous pour enregistrer des produits.', loading:'Chargement de la marketplace…', error:'Une erreur est survenue. Réessayez.',
    authRequired:'Veuillez d’abord vous connecter.', success:'Votre demande a été envoyée.', close:'Fermer', viewShop:'Voir les produits', campusOnly:'Pensé pour la communauté DAUST',
    productPending:'Votre produit a été envoyé et attend une validation.', vendorPending:'Votre demande vendeur attend la validation de l’administration.',
    noVendor:'Vous n’avez pas encore de compte vendeur.', status:'Statut', myProducts:'Mes produits', menu:'Menu', language:'Langue', emptySearch:'Aucun résultat. Essayez une autre recherche.',
    authHint:'Si la confirmation par e-mail est activée, vérifiez votre boîte de réception.', phoneDuplicate:'Ce numéro est déjà associé à un compte. Veuillez utiliser un autre numéro.', invalidPhone:'Saisissez un numéro valide avec indicatif, ou un numéro sénégalais valide.', passwordRule:'Utilisez au moins 8 caractères. Lettres, chiffres et symboles sont acceptés.', emailLimit:'Supabase a temporairement limité les e-mails de confirmation. Veuillez patienter avant de réessayer.', invalidEmail:'Saisissez une adresse e-mail valide, par exemple nom@gmail.com.', authNetwork:'Impossible de joindre le service de connexion. Vérifiez votre connexion et réessayez.', loginTab:'Connexion', registerTab:'Créer un compte', adminPanel:'Validation admin', reviewQueue:'Demandes à examiner', pendingVendors:'Demandes vendeurs', pendingProducts:'Produits à valider', approve:'Approuver', reject:'Refuser', noPending:'Aucune demande en attente.', vendorApproved:'Vendeur approuvé.', productPublished:'Produit publié.', actionFailed:'Impossible de terminer cette action.', outOfStock:'Rupture de stock', orderPending:'Nouvelle commande', orderConfirmed:'Confirmée', orderPreparing:'En préparation', orderReady:'Prête à récupérer', orderShipped:'Expédiée', orderCompleted:'Terminée', orderCancelled:'Annulée', acceptOrder:'Accepter', declineOrder:'Refuser', startPreparing:'Commencer la préparation', markReady:'Prête à récupérer', markShipped:'Marquer comme expédiée', cancelOrder:'Annuler la commande', confirmDelivery:'Confirmer la réception', paymentLabel:'Paiement', contactSeller:'Contacter le vendeur', marketplaceMessages:'Messagerie marketplace', inbox:'Boîte de réception', noConversations:'Aucune conversation. Ouvrez un produit pour contacter son vendeur.', writeMessage:'Écrire un message…', sendMessage:'Envoyer', reviewPurchase:'Évaluer l’achat', leaveReview:'Laisser un avis', rating:'Note', reviewText:'Votre avis (facultatif)', reportProblem:'Signaler un problème', dispute:'Litige de commande', disputeReason:'Motif', details:'Détails', sendReport:'Envoyer le signalement', noDisputes:'Aucun signalement.', disputeOpen:'Ouvert', disputeReview:'En cours', disputeResolved:'Résolu', disputeRejected:'Rejeté', adminResponse:'Réponse de l’administration', saveResolution:'Enregistrer la décision', reasonNotReceived:'Commande non reçue', reasonWrongItem:'Article incorrect', reasonDamaged:'Article endommagé', reasonPayment:'Problème de paiement', reasonUnresponsive:'Interlocuteur injoignable', reasonBuyer:'Problème avec l’acheteur', reasonOther:'Autre'
  }
}

const categoryIcons = { 'books-study-supplies':BookOpen, electronics:Laptop, 'clothing-accessories':Shirt, 'food-drinks':Utensils, services:Wrench, other:Grid2X2 }
const categoryKeys = { 'books-study-supplies':'books', electronics:'electronics', 'clothing-accessories':'clothing', 'food-drinks':'food', services:'services', other:'other' }
const money = value => new Intl.NumberFormat('fr-FR').format(Number(value || 0)) + ' FCFA'
const isValidEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim())
const normalizePhone = value => {
  let phone = String(value || '').trim().replace(/[\s().-]/g, '')
  if (phone.startsWith('00221')) phone = '+221' + phone.slice(5)
  else if (/^[0-9]{9}$/.test(phone)) phone = '+221' + phone
  else if (/^221[0-9]{9}$/.test(phone)) phone = '+' + phone
  return phone
}
const isValidPhone = value => /^\+?[1-9][0-9]{7,14}$/.test(value)

function App() {
  const [lang,setLang] = useState('en')
  const t = copy[lang]
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const base = import.meta.env.BASE_URL
    const register = () => navigator.serviceWorker.register(`${base}sw.js`, { scope: base })
      .catch(error => console.error('DAUST SHOP offline support could not be registered:', error))
    if (document.readyState === 'complete') register()
    else window.addEventListener('load', register, { once: true })
  }, [])
  const [session,setSession] = useState(null)
  const [profile,setProfile] = useState(null)
  const [publicProfiles,setPublicProfiles] = useState({})
  const [profileSaving,setProfileSaving] = useState(false)
  const [profileCrop,setProfileCrop] = useState(null)
  const [cropZoom,setCropZoom] = useState(1)
  const [cropX,setCropX] = useState(50)
  const [cropY,setCropY] = useState(50)
  const [products,setProducts] = useState([])
  const [categories,setCategories] = useState([])
  const [vendor,setVendor] = useState(null)
  const [myProducts,setMyProducts] = useState([])
  const [favorites,setFavorites] = useState([])
  const [loading,setLoading] = useState(true)
  const [search,setSearch] = useState('')
  const [activeCategory,setActiveCategory] = useState('all')
  const [modal,setModal] = useState('')
  const [authMode,setAuthMode] = useState('login')
  const [cart,setCart] = useState([])
  const [paymentMethod,setPaymentMethod] = useState('wave')
  const [checkoutMethods,setCheckoutMethods] = useState({})
  const [checkoutOrders,setCheckoutOrders] = useState([])
  const [customerOrders,setCustomerOrders] = useState([])
  const [sellerOrders,setSellerOrders] = useState([])
  const [notice,setNotice] = useState('')
  const [busy,setBusy] = useState(false)
  const [mobileMenu,setMobileMenu] = useState(false)
  const paymentAppLinks = {
    wave: {
      android: 'https://play.google.com/store/apps/details?id=com.wave.personal',
      ios: 'https://apps.apple.com/sn/app/wave-mobile-money/id1523884528',
      desktop: 'https://www.wave.com/'
    },
    orange: {
      android: 'https://play.google.com/store/apps/details?id=com.orange.myorange.osn',
      ios: 'https://apps.apple.com/sn/app/orange-max-it-s%C3%A9n%C3%A9gal/id1039327980',
      mobile: 'https://onelink.to/6h78t2',
      desktop: 'https://www.orange.sn/actualite/max-it-aksina'
    }
  }
  const openPaymentApp = method => {
    setPaymentMethod(method)
    const ua = navigator.userAgent || ''
    const platform = /iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : 'desktop'
    if (platform !== 'desktop') window.location.assign(method === 'orange' ? paymentAppLinks.orange.mobile : paymentAppLinks[method][platform])
  }
  const [adminVendors,setAdminVendors] = useState([])
  const [adminProducts,setAdminProducts] = useState([])
  const [adminMessages,setAdminMessages] = useState([])
  const [adminOrders,setAdminOrders] = useState([])
  const [marketplaceConversations,setMarketplaceConversations] = useState([])
  const [activeConversationId,setActiveConversationId] = useState(null)
  const [unreadConversations,setUnreadConversations] = useState({})
  const [selectedReviewProduct,setSelectedReviewProduct] = useState(null)
  const [selectedProductReviews,setSelectedProductReviews] = useState([])
  const conversationThreadRef = useRef(null)
  const [conversationMessages,setConversationMessages] = useState([])
  const [myReviews,setMyReviews] = useState([])
  const [productRatings,setProductRatings] = useState({})
  const [orderDisputes,setOrderDisputes] = useState([])
  const [adminDisputes,setAdminDisputes] = useState([])
  const [reviewOrder,setReviewOrder] = useState(null)
  const [disputeOrder,setDisputeOrder] = useState(null)
  const [userMessages,setUserMessages] = useState([])
  const [messageBusy,setMessageBusy] = useState(false)
  const [reviewingVendorId,setReviewingVendorId] = useState(null)
  const [editProductId,setEditProductId] = useState(null)
  const [replaceProductImage,setReplaceProductImage] = useState(false)
  const seenVendorRequests = useRef(null)
  const previousSellerStatus = useRef(null)
  const seenCustomerOrderStatuses = useRef(null)
  const seenSellerOrderIds = useRef(null)
  const adminUserId = 'd5c19abf-e77d-4d1c-ac09-d737b10de26c'
  const isAdmin = session?.user?.app_metadata?.role === 'admin'

  const refreshMarketplace = async () => {
    try {
      const [{data: cats,error:categoryError},{data: items,error:productError}] = await Promise.all([
        supabase.from('categories').select('*').eq('is_active',true).order('sort_order'),
        supabase.from('products').select('*, vendors(store_name, vendor_type, contact_phone, wave_phone, maxit_phone, owner_id)').eq('status','published').order('created_at',{ascending:false})
      ])
      if (categoryError) throw categoryError
      if (productError) throw productError
      const {data:ratings,error:ratingError}=await supabase.from('product_reviews').select('product_id,rating').eq('status','published')
      if (ratingError) throw ratingError
      const ratingMap={}
      ;(ratings||[]).forEach(row=>{const item=ratingMap[row.product_id]||(ratingMap[row.product_id]={sum:0,count:0});item.sum+=Number(row.rating);item.count++})
      setProductRatings(ratingMap)
      const sellerIds=[...new Set((items||[]).map(item=>item.vendors?.owner_id).filter(Boolean))]
      const {data:sellerProfiles}=sellerIds.length?await supabase.from('public_profiles').select('id,full_name,avatar_path').in('id',sellerIds):{data:[]}
      const sellerProfileMap=Object.fromEntries((sellerProfiles||[]).map(item=>[item.id,item]))
      setPublicProfiles(old=>({...old,...sellerProfileMap}))
      setCategories(cats || [])
      setProducts((items || []).map(item=>({...item,public_profile:sellerProfileMap[item.vendors?.owner_id]||null})))
    } catch(error) {
      console.error('Marketplace loading failed:',error)
      setNotice(t.error)
    } finally {
      setLoading(false)
    }
  }

  const refreshAdminQueue = async () => {
    const [{data: pendingVendors},{data: pendingProducts},{data: inbox},{data: orders},{data: disputes}] = await Promise.all([
      supabase.from('vendors').select('*').eq('status','pending').order('created_at',{ascending:true}),
      supabase.from('products').select('*, vendors(store_name)').eq('status','pending_review').order('created_at',{ascending:true}),
      supabase.from('admin_messages').select('*').eq('recipient_id',adminUserId).order('created_at',{ascending:false}).limit(100),
      supabase.from('orders').select('*').order('created_at',{ascending:false}).limit(100),
      supabase.from('order_disputes').select('*, orders(company_name,customer_name,total_xof)').order('created_at',{ascending:false}).limit(100)
    ])
    setAdminVendors(pendingVendors || [])
    setAdminProducts(pendingProducts || [])
    setAdminOrders(orders || [])
    setAdminDisputes(disputes || [])
    const senderIds=[...new Set((inbox||[]).map(m=>m.sender_id))]
    const {data:senderProfiles}=senderIds.length?await supabase.from('profiles').select('id,full_name,phone').in('id',senderIds):{data:[]}
    setAdminMessages((inbox || []).map(m=>({...m,sender:senderProfiles?.find(p=>p.id===m.sender_id)})))
  }

  const refreshAccount = async current => {
    if (!current) {
      setProfile(null); setVendor(null); setMyProducts([]); setFavorites([]); setUserMessages([])
      setCustomerOrders([]); setSellerOrders([]); setMarketplaceConversations([]); setMyReviews([]); setOrderDisputes([]); setActiveConversationId(null); setConversationMessages([]); setUnreadConversations({})
      return
    }
    const [{data:p},{data:v},{data:favs},{data:messagesSent},{data:messagesReceived}] = await Promise.all([
      supabase.from('profiles').select('*').eq('id',current.user.id).maybeSingle(),
      supabase.from('vendors').select('*').eq('owner_id',current.user.id).maybeSingle(),
      supabase.from('favorites').select('product_id').eq('user_id',current.user.id),
      supabase.from('admin_messages').select('*').eq('sender_id',current.user.id).order('created_at',{ascending:false}).limit(50),
      supabase.from('admin_messages').select('*').eq('recipient_id',current.user.id).order('created_at',{ascending:false}).limit(50)
    ])
    const [{data:mine},{data:customerOrderRows},{data:sellerOrderRows},{data:buyerConversations},{data:sellerConversations},{data:reviews},{data:buyerDisputes},{data:sellerDisputes},{data:unreadRows}] = await Promise.all([
      v?.id ? supabase.from('products').select('*').eq('vendor_id',v.id).order('created_at',{ascending:false}) : Promise.resolve({data:[]}),
      supabase.from('orders').select('*').eq('customer_id',current.user.id).order('created_at',{ascending:false}).limit(50),
      v?.id ? supabase.from('orders').select('*').eq('vendor_id',v.id).order('created_at',{ascending:false}).limit(100) : Promise.resolve({data:[]}),
      supabase.from('marketplace_conversations').select('*').eq('buyer_id',current.user.id).order('updated_at',{ascending:false}),
      supabase.from('marketplace_conversations').select('*').eq('seller_id',current.user.id).order('updated_at',{ascending:false}),
      supabase.from('product_reviews').select('order_id,product_id,rating').eq('buyer_id',current.user.id),
      supabase.from('order_disputes').select('*').eq('buyer_id',current.user.id).order('created_at',{ascending:false}),
      supabase.from('order_disputes').select('*').eq('seller_id',current.user.id).order('created_at',{ascending:false}),
      supabase.from('marketplace_messages').select('conversation_id').neq('sender_id',current.user.id).is('read_at',null)
    ])
    const participantIds=[...new Set([...(buyerConversations||[]),...(sellerConversations||[])].flatMap(c=>[c.buyer_id,c.seller_id]).filter(id=>id&&id!==current.user.id))]
    const {data:participantProfiles}=participantIds.length?await supabase.from('public_profiles').select('id,full_name,avatar_path').in('id',participantIds):{data:[]}
    if (participantProfiles?.length) setPublicProfiles(old=>({...old,...Object.fromEntries(participantProfiles.map(item=>[item.id,item]))}))
    setProfile(p || null); setVendor(v || null); setMyProducts(mine || [])
    setFavorites((favs || []).map(x=>x.product_id))
    setUserMessages([...(messagesSent||[]),...(messagesReceived||[])].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)))
    setCustomerOrders(customerOrderRows || [])
    setCheckoutOrders(old=>old.map(order=>customerOrderRows?.find(row=>row.id===order.id)||order))
    setSellerOrders(sellerOrderRows || [])
    const conversationMap=new Map([...(buyerConversations||[]),...(sellerConversations||[])].map(row=>[row.id,row]))
    setMarketplaceConversations([...conversationMap.values()].sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at)))
    const unreadMap={}
    ;(unreadRows||[]).forEach(row=>{unreadMap[row.conversation_id]=(unreadMap[row.conversation_id]||0)+1})
    setUnreadConversations(unreadMap)
    setMyReviews(reviews || [])
    const disputeMap=new Map([...(buyerDisputes||[]),...(sellerDisputes||[])].map(row=>[row.id,row]))
    setOrderDisputes([...disputeMap.values()].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)))
    if (current.user.app_metadata?.role === 'admin') await refreshAdminQueue()
    else { setAdminVendors([]); setAdminProducts([]) }
  }

  const refreshConversationInbox = async current => {
    if (!current?.user?.id) return
    const [{data:buyerRows},{data:sellerRows},{data:unreadRows}] = await Promise.all([
      supabase.from('marketplace_conversations').select('*').eq('buyer_id',current.user.id).order('updated_at',{ascending:false}),
      supabase.from('marketplace_conversations').select('*').eq('seller_id',current.user.id).order('updated_at',{ascending:false}),
      supabase.from('marketplace_messages').select('conversation_id').neq('sender_id',current.user.id).is('read_at',null)
    ])
    const rows=new Map([...(buyerRows||[]),...(sellerRows||[])].map(row=>[row.id,row]))
    setMarketplaceConversations([...rows.values()].sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at)))
    const unread={}
    ;(unreadRows||[]).forEach(row=>{unread[row.conversation_id]=(unread[row.conversation_id]||0)+1})
    setUnreadConversations(unread)
  }

  const refreshDisputes = async current => {
    if (!current?.user?.id) return
    const [{data:buyerRows},{data:sellerRows}] = await Promise.all([
      supabase.from('order_disputes').select('*').eq('buyer_id',current.user.id).order('created_at',{ascending:false}),
      supabase.from('order_disputes').select('*').eq('seller_id',current.user.id).order('created_at',{ascending:false})
    ])
    const rows=new Map([...(buyerRows||[]),...(sellerRows||[])].map(row=>[row.id,row]))
    setOrderDisputes([...rows.values()].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)))
    if (current.user.app_metadata?.role==='admin') {
      const {data}=await supabase.from('order_disputes').select('*, orders(company_name,customer_name,total_xof)').order('created_at',{ascending:false}).limit(100)
      setAdminDisputes(data||[])
    }
  }

  useEffect(() => {
    let alive = true
    supabase.auth.getSession().then(async ({data}) => {
      if (!alive) return
      setSession(data.session)
      await refreshAccount(data.session)
      await refreshMarketplace()
    })
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,next) => {
      setSession(next)
      queueMicrotask(() => refreshAccount(next))
    })
    return () => { alive=false; subscription.unsubscribe() }
  }, [])

  // Realtime replaces frequent full-account polling, reducing unnecessary Data API traffic.
  useEffect(() => {
    if (!session?.user?.id) return
    let refreshTimer,conversationTimer,disputeTimer
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => {
        refreshAccount(session).catch(error => console.error('Account refresh failed:', error))
      }, 180)
    }
    const scheduleConversationRefresh=()=>{
      window.clearTimeout(conversationTimer)
      conversationTimer=window.setTimeout(()=>refreshConversationInbox(session).catch(error=>console.error('Conversation refresh failed:',error)),180)
    }
    const scheduleDisputeRefresh=()=>{
      window.clearTimeout(disputeTimer)
      disputeTimer=window.setTimeout(()=>refreshDisputes(session).catch(error=>console.error('Dispute refresh failed:',error)),180)
    }
    const channel = supabase.channel('marketplace-user-' + session.user.id)
      .on('postgres_changes',{event:'*',schema:'public',table:'orders',filter:'customer_id=eq.'+session.user.id},scheduleRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'admin_messages',filter:'recipient_id=eq.'+session.user.id},scheduleRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'admin_messages',filter:'sender_id=eq.'+session.user.id},scheduleRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'products'},()=>refreshMarketplace().catch(error=>console.error('Marketplace refresh failed:',error)))
      .on('postgres_changes',{event:'*',schema:'public',table:'vendors',filter:'owner_id=eq.'+session.user.id},scheduleRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'marketplace_conversations'},scheduleConversationRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'marketplace_messages'},payload=>{
        scheduleConversationRefresh()
        if(payload.new?.conversation_id===activeConversationId){
          loadConversationMessages(activeConversationId)
        }
      })
      .on('postgres_changes',{event:'*',schema:'public',table:'order_disputes'},scheduleDisputeRefresh)
      .on('postgres_changes',{event:'*',schema:'public',table:'product_reviews'},()=>refreshMarketplace().catch(error=>console.error(error)))
    if (vendor?.id) {
      channel.on('postgres_changes',{event:'*',schema:'public',table:'orders',filter:'vendor_id=eq.'+vendor.id},scheduleRefresh)
    }
    if (isAdmin) {
      channel.on('postgres_changes',{event:'*',schema:'public',table:'orders'},scheduleRefresh)
    }
    channel.subscribe()
    return () => {
      window.clearTimeout(refreshTimer)
      window.clearTimeout(conversationTimer)
      window.clearTimeout(disputeTimer)
      supabase.removeChannel(channel)
    }
  },[session?.user?.id,vendor?.id,isAdmin,activeConversationId])

  useEffect(() => {
    if (!isAdmin) { seenVendorRequests.current=null; return }
    const ids=adminVendors.map(v=>v.id).sort()
    if (seenVendorRequests.current===null) { seenVendorRequests.current=ids; return }
    const added=ids.filter(id=>!seenVendorRequests.current.includes(id))
    if (added.length) notify(added.length===1?'New seller application received.':'New seller applications received.')
    seenVendorRequests.current=ids
  },[adminVendors,isAdmin])

  useEffect(() => {
    if (!vendor) { previousSellerStatus.current=null; return }
    if (previousSellerStatus.current && previousSellerStatus.current!==vendor.status) {
      if (vendor.status==='approved') notify('You are officially recognized as a Seller ✅ Your seller workspace is now active.')
      if (vendor.status==='rejected') notify('Your seller application was not approved. Please check your messages for details.')
    }
    previousSellerStatus.current=vendor.status
  },[vendor?.status])

  useEffect(() => {
    const current = new Map(customerOrders.map(order=>[order.id,{payment:order.payment_status,status:order.order_status}]))
    if (seenCustomerOrderStatuses.current === null) {
      seenCustomerOrderStatuses.current = current
      return
    }
    customerOrders.forEach(order => {
      const previous = seenCustomerOrderStatuses.current.get(order.id)
      if (!previous) return
      if (previous.payment !== 'received' && order.payment_status === 'received') {
        notify(`${t.paymentReceived} — ${t.chooseCompanyThanks} ${order.company_name}!`)
      } else if (previous.status !== order.order_status) {
        notify(`${order.company_name}: ${orderStatusLabel(order)}`)
      }
    })
    seenCustomerOrderStatuses.current = current
  },[customerOrders,lang])

  useEffect(() => {
    if (!vendor?.id) { seenSellerOrderIds.current=null; return }
    const ids=new Set(sellerOrders.map(order=>order.id))
    if (seenSellerOrderIds.current===null) { seenSellerOrderIds.current=ids; return }
    const added=[...ids].filter(id=>!seenSellerOrderIds.current.has(id))
    if (added.length) notify(added.length===1?'New customer order received.':'New customer orders received.')
    seenSellerOrderIds.current=ids
  },[sellerOrders,vendor?.id])

  const visibleProducts = useMemo(() => products.filter(p => {
    const term = search.trim().toLowerCase()
    const matchText = !term || [p.title,p.description,p.vendors?.store_name].some(v => String(v || '').toLowerCase().includes(term))
    const matchCategory = activeCategory === 'all' || p.category_id === activeCategory
    return matchText && matchCategory
  }),[products,search,activeCategory])

  const notify = message => { setNotice(message); window.setTimeout(()=>setNotice(''),4200) }
  const signOut = async () => { await supabase.auth.signOut(); setModal(''); notify(t.success) }
  const avatarUrl = path => path ? supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl : ''
  const conversationProfile = conversation => publicProfiles[conversation?.buyer_id===session?.user.id?conversation?.seller_id:conversation?.buyer_id]
  const saveProfile = async e => {
    e.preventDefault()
    if (!session || profileSaving) return
    const form=new FormData(e.currentTarget)
    const fullName=String(form.get('full_name')||'').trim()
    const phone=String(form.get('phone')||'').trim()
    if (fullName.length<2) { notify(lang==='fr'?'Veuillez saisir votre nom complet.':'Please enter your full name.'); return }
    setProfileSaving(true)
    const values={id:session.user.id,full_name:fullName,phone,avatar_path:profile?.avatar_path||null,updated_at:new Date().toISOString()}
    const [privateResult,publicResult]=await Promise.all([
      supabase.from('profiles').upsert(values,{onConflict:'id'}),
      supabase.from('public_profiles').upsert({id:session.user.id,full_name:fullName,avatar_path:profile?.avatar_path||null,updated_at:values.updated_at},{onConflict:'id'})
    ])
    setProfileSaving(false)
    if (privateResult.error||publicResult.error) { notify((privateResult.error||publicResult.error).message); return }
    setProfile(old=>({...old,...values}))
    setPublicProfiles(old=>({...old,[session.user.id]:{id:session.user.id,full_name:fullName,avatar_path:profile?.avatar_path||null}}))
    setModal('account')
    notify(lang==='fr'?'Profil mis à jour.':'Profile updated.')
  }
  const uploadProfileAvatar = e => {
    const file=e.target.files?.[0]
    e.target.value=''
    if (!file||!session) return
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024) {
      notify(lang==='fr'?'Choisissez une image JPG, PNG ou WebP de 5 Mo maximum.':'Choose a JPG, PNG or WebP image up to 5 MB.')
      return
    }
    const reader=new FileReader()
    reader.onload=()=>{setProfileCrop({src:reader.result,type:file.type});setCropZoom(1);setCropX(50);setCropY(50)}
    reader.onerror=()=>notify(lang==='fr'?'Impossible de lire cette image.':'Could not read this image.')
    reader.readAsDataURL(file)
  }
  const applyProfileCrop = async () => {
    if (!profileCrop||!session||profileSaving) return
    const img=new Image()
    img.onload=async()=>{
      const size=Math.min(img.naturalWidth,img.naturalHeight)/cropZoom
      const sx=(img.naturalWidth-size)*(cropX/100)
      const sy=(img.naturalHeight-size)*(cropY/100)
      const canvas=document.createElement('canvas')
      canvas.width=512;canvas.height=512
      const ctx=canvas.getContext('2d')
      ctx.drawImage(img,sx,sy,size,size,0,0,512,512)
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,profileCrop.type,0.92))
      if(!blob){notify(lang==='fr'?'Impossible de recadrer cette image.':'Could not crop this image.');return}
      setProfileSaving(true)
      const ext=profileCrop.type==='image/png'?'png':profileCrop.type==='image/webp'?'webp':'jpg'
      const path=session.user.id+'/'+Date.now()+'.'+ext
      const {error:uploadError}=await supabase.storage.from('avatars').upload(path,blob,{cacheControl:'3600',upsert:false,contentType:profileCrop.type})
      if(uploadError){setProfileSaving(false);notify(uploadError.message);return}
      const fullName=profile?.full_name||session.user.user_metadata?.full_name||session.user.email?.split('@')[0]||'DAUST member'
      const values={id:session.user.id,full_name:fullName,phone:profile?.phone||'',avatar_path:path,updated_at:new Date().toISOString()}
      const [privateResult,publicResult]=await Promise.all([
        supabase.from('profiles').upsert(values,{onConflict:'id'}),
        supabase.from('public_profiles').upsert({id:session.user.id,full_name:fullName,avatar_path:path,updated_at:values.updated_at},{onConflict:'id'})
      ])
      setProfileSaving(false)
      if(privateResult.error||publicResult.error){await supabase.storage.from('avatars').remove([path]);notify((privateResult.error||publicResult.error).message);return}
      if(profile?.avatar_path)await supabase.storage.from('avatars').remove([profile.avatar_path])
      setProfile(old=>({...old,...values}))
      setPublicProfiles(old=>({...old,[session.user.id]:{id:session.user.id,full_name:fullName,avatar_path:path}}))
      setProfileCrop(null)
      notify(lang==='fr'?'Photo de profil mise à jour.':'Profile picture updated.')
    }
    img.onerror=()=>notify(lang==='fr'?'Impossible de charger cette image.':'Could not load this image.')
    img.src=profileCrop.src
  }
  const removeProfileAvatar = async () => {
    if (!session||!profile?.avatar_path||profileSaving) return
    setProfileSaving(true)
    const oldPath=profile.avatar_path
    const values={id:session.user.id,full_name:profile.full_name||'',phone:profile.phone||'',avatar_path:null,updated_at:new Date().toISOString()}
    const [privateResult,publicResult]=await Promise.all([
      supabase.from('profiles').upsert(values,{onConflict:'id'}),
      supabase.from('public_profiles').upsert({id:session.user.id,full_name:values.full_name,avatar_path:null,updated_at:values.updated_at},{onConflict:'id'})
    ])
    if (privateResult.error||publicResult.error) { setProfileSaving(false); notify((privateResult.error||publicResult.error).message); return }
    await supabase.storage.from('avatars').remove([oldPath])
    setProfile(old=>({...old,avatar_path:null}))
    setPublicProfiles(old=>({...old,[session.user.id]:{id:session.user.id,full_name:values.full_name,avatar_path:null}}))
    setProfileSaving(false)
    notify(lang==='fr'?'Photo supprimée.':'Profile picture removed.')
  }
  const toggleFavorite = async product => {
    if (!session) { setAuthMode('login'); setModal('auth'); return }
    const exists = favorites.includes(product.id)
    const result = exists
      ? await supabase.from('favorites').delete().eq('user_id',session.user.id).eq('product_id',product.id)
      : await supabase.from('favorites').insert({user_id:session.user.id,product_id:product.id})
    if (result.error) notify(result.error.message)
    else setFavorites(old => exists ? old.filter(id=>id!==product.id) : [...old,product.id])
  }
  const isOwnProduct = product => Boolean(vendor?.status==='approved' && vendor?.id && product?.vendor_id===vendor.id)
  const editOwnProduct = product => {
    if (!isOwnProduct(product)) return
    setEditProductId(product.id)
    setReplaceProductImage(false)
    setModal('addProduct')
  }
  const addToCart = product => {
    if (isOwnProduct(product)) { editOwnProduct(product); return }
    if (Number(product.stock_quantity||0) < 1) { notify(t.outOfStock); return }
    setCart(old => { const found=old.find(x=>x.id===product.id); return found ? old.map(x=>x.id===product.id?{...x,qty:x.qty+1}:x) : [...old,{...product,qty:1}] })
    notify(t.added)
  }

  const checkoutGroups = useMemo(() => {
    const groups = new Map()
    cart.forEach(item => {
      const vendorId = item.vendor_id
      if (!vendorId) return
      if (!groups.has(vendorId)) groups.set(vendorId,{vendorId,vendor:item.vendors||{},items:[]})
      groups.get(vendorId).items.push(item)
    })
    return [...groups.values()]
  },[cart])

  const startCheckout = () => {
    if (!session) { openAuth('login'); return }
    if (!checkoutGroups.length) { notify(t.emptyCart); return }
    setCheckoutMethods(old => {
      const next = {...old}
      checkoutGroups.forEach(group => {
        if (!next[group.vendorId]) next[group.vendorId] = group.vendor.wave_phone ? 'wave' : 'maxit'
      })
      return next
    })
    setModal('checkout')
  }

  const placeOrders = async () => {
    if (!session) { openAuth('login'); return }
    if (!checkoutGroups.length || busy) return
    setBusy(true)
    const created=[]
    for (const group of checkoutGroups) {
      const method=checkoutMethods[group.vendorId]
      const paymentPhone=method==='wave'?group.vendor.wave_phone:group.vendor.maxit_phone
      if (!paymentPhone) {
        setBusy(false)
        notify(lang==='fr'?'Ce vendeur n’a pas renseigné ce moyen de paiement.':'This seller has not configured the selected payment method.')
        return
      }
      const {data,error}=await supabase.from('orders').insert({
        customer_id:session.user.id,
        vendor_id:group.vendorId,
        company_name:'',
        customer_name:profile?.full_name||'',
        items:group.items.map(item=>({product_id:item.id,qty:item.qty})),
        total_xof:1,
        payment_method:method,
        payment_phone:''
      }).select('*').single()
      if (error) {
        setBusy(false)
        notify(error.message || t.actionFailed)
        if (created.length) {
          setCheckoutOrders(created)
          setCart(old=>old.filter(item=>!created.some(order=>order.vendor_id===item.vendor_id)))
          setModal('paymentInstructions')
          await refreshAccount(session)
        }
        return
      }
      created.push(data)
    }
    setBusy(false)
    setCheckoutOrders(created)
    setCart(old=>old.filter(item=>!created.some(order=>order.vendor_id===item.vendor_id)))
    setModal('paymentInstructions')
    await refreshAccount(session)
    await refreshMarketplace()
  }

  const markOrderPaid = async order => {
    const {data,error}=await supabase.from('orders')
      .update({payment_status:'customer_says_paid'})
      .eq('id',order.id).eq('payment_status','awaiting_customer')
      .select('*').maybeSingle()
    if (error || !data) { notify(error?.message || t.actionFailed); return }
    setCheckoutOrders(old=>old.map(item=>item.id===order.id?data:item))
    await refreshAccount(session)
    notify(t.waitingSeller)
  }

  const confirmSellerPayment = async order => {
    if (!vendor?.id || busy) return
    setBusy(true)
    const {data,error}=await supabase.from('orders')
      .update({payment_status:'received'})
      .eq('id',order.id).eq('vendor_id',vendor.id).eq('payment_status','customer_says_paid')
      .select('*').maybeSingle()
    setBusy(false)
    if (error || !data) { notify(error?.message || t.actionFailed); return }
    await refreshAccount(session)
    notify(t.paymentReceived+' — '+t.chooseCompanyThanks+' '+order.company_name+'!')
  }

  const orderStatusLabel = order => ({
    pending:t.orderPending,
    confirmed:t.orderConfirmed,
    preparing:t.orderPreparing,
    ready_for_pickup:t.orderReady,
    shipped:t.orderShipped,
    completed:t.orderCompleted,
    cancelled:t.orderCancelled
  }[order.order_status] || t.orderPending)
  const paymentStatusLabel = order => order.payment_status==='received'
    ? t.paymentReceived
    : order.payment_status==='customer_says_paid' ? t.awaitingSeller : t.awaitingPayment
  const disputeReasonLabel = reason => ({not_received:t.reasonNotReceived,wrong_item:t.reasonWrongItem,damaged:t.reasonDamaged,payment_issue:t.reasonPayment,seller_unresponsive:t.reasonUnresponsive,buyer_issue:t.reasonBuyer,other:t.reasonOther}[reason]||t.reasonOther)

  const updateOrderStatus = async (order,nextStatus) => {
    if (!session || busy) return
    setBusy(true)
    try {
      const {data,error}=await supabase.from('orders')
        .update({order_status:nextStatus})
        .eq('id',order.id)
        .select('*')
        .maybeSingle()
      if (error) throw error
      if (!data) throw new Error(t.actionFailed)
      await refreshAccount(session)
      notify(lang==='fr'?'Statut de la commande mis à jour.':'Order status updated.')
    } catch(error) {
      notify(error?.message || t.actionFailed)
    } finally {
      setBusy(false)
    }
  }


  const loadConversationMessages = async conversationId => {
    if (!conversationId) { setConversationMessages([]); return }
    const {data,error}=await supabase.from('marketplace_messages').select('*').eq('conversation_id',conversationId).order('created_at',{ascending:true}).limit(200)
    if (error) { notify(error.message); return }
    setConversationMessages(data||[])
    if (session?.user?.id && (data||[]).some(message=>message.sender_id!==session.user.id&&!message.read_at)) {
      const {error:readError}=await supabase.from('marketplace_messages').update({read_at:new Date().toISOString()}).eq('conversation_id',conversationId).neq('sender_id',session.user.id).is('read_at',null)
      if (readError) console.error('Unable to mark messages as read:',readError)
      else setUnreadConversations(old=>({...old,[conversationId]:0}))
    }
  }

  const openSellerConversation = async product => {
    if (!session) { openAuth('login'); return }
    if (isOwnProduct(product)) return
    const sellerId=product.vendors?.owner_id
    if (!sellerId || !product.vendor_id) { notify(t.actionFailed); return }
    setBusy(true)
    try {
      let {data:conversation,error}=await supabase.from('marketplace_conversations').select('*')
        .eq('buyer_id',session.user.id).eq('vendor_id',product.vendor_id).maybeSingle()
      if (error) throw error
      if (!conversation) {
        const created=await supabase.from('marketplace_conversations').insert({
          buyer_id:session.user.id,seller_id:sellerId,vendor_id:product.vendor_id,
          product_id:product.id,buyer_name:profile?.full_name||session.user.email||'Buyer',
          seller_name:product.vendors?.store_name||'DAUST seller'
        }).select('*').single()
        if (created.error) {
          if (created.error.code==='23505') {
            const retry=await supabase.from('marketplace_conversations').select('*').eq('buyer_id',session.user.id).eq('vendor_id',product.vendor_id).single()
            if (retry.error) throw retry.error
            conversation=retry.data
          } else throw created.error
        } else conversation=created.data
      }
      await refreshConversationInbox(session)
      setActiveConversationId(conversation.id)
      setModal('messages')
    } catch(error) {
      notify(error?.message||t.actionFailed)
    } finally { setBusy(false) }
  }

  const sendMarketplaceMessage = async e => {
    e.preventDefault()
    if (!session||!activeConversationId||messageBusy) return
    const form=e.currentTarget
    const body=String(new FormData(form).get('message')||'').trim()
    if (!body) return
    setMessageBusy(true)
    const {error}=await supabase.from('marketplace_messages').insert({
      conversation_id:activeConversationId,sender_id:session.user.id,body
    })
    setMessageBusy(false)
    if (error) { notify(error.message); return }
    form.reset()
    await loadConversationMessages(activeConversationId)
    await refreshConversationInbox(session)
  }

  const openProductReviews = async product => {
    setSelectedReviewProduct(product)
    const {data,error}=await supabase.from('product_reviews').select('rating,body,created_at').eq('product_id',product.id).eq('status','published').order('created_at',{ascending:false}).limit(50)
    if (error) { notify(error.message); return }
    setSelectedProductReviews(data||[])
    setModal('productReviews')
  }

  const submitProductReview = async e => {
    e.preventDefault()
    if (!session||!reviewOrder||busy) return
    const form=new FormData(e.currentTarget)
    setBusy(true)
    const {error}=await supabase.from('product_reviews').insert({
      order_id:reviewOrder.order.id,product_id:reviewOrder.item.product_id,
      vendor_id:reviewOrder.order.vendor_id,buyer_id:session.user.id,
      rating:Number(form.get('rating')),body:String(form.get('body')||'').trim()||null
    })
    setBusy(false)
    if (error) { notify(error.code==='23505'?(lang==='fr'?'Vous avez déjà évalué cet article.':'You already reviewed this item.'):error.message); return }
    setReviewOrder(null); setModal('account')
    await refreshAccount(session); await refreshMarketplace()
    notify(lang==='fr'?'Merci pour votre avis !':'Thank you for your review!')
  }

  const openOrderDispute = async (order,isSeller=false) => {
    if (!session) return
    let sellerId=session.user.id
    if (!isSeller) {
      const {data,error}=await supabase.from('vendors').select('owner_id').eq('id',order.vendor_id).maybeSingle()
      if (error||!data?.owner_id) { notify(error?.message||t.actionFailed); return }
      sellerId=data.owner_id
    }
    setDisputeOrder({...order,seller_id:sellerId})
    setModal('dispute')
  }

  const submitOrderDispute = async e => {
    e.preventDefault()
    if (!session||!disputeOrder||busy) return
    const form=new FormData(e.currentTarget)
    setBusy(true)
    const {error}=await supabase.from('order_disputes').insert({
      order_id:disputeOrder.id,buyer_id:disputeOrder.customer_id,
      seller_id:disputeOrder.seller_id,vendor_id:disputeOrder.vendor_id,
      opened_by:session.user.id,reason:String(form.get('reason')),
      details:String(form.get('details')||'').trim()
    })
    setBusy(false)
    if (error) { notify(error.code==='23505'?(lang==='fr'?'Un signalement existe déjà pour cette commande.':'A report already exists for this order.'):error.message); return }
    setDisputeOrder(null); setModal('account')
    await refreshDisputes(session)
    notify(lang==='fr'?'Signalement envoyé à l’administration.':'Your report was sent to the administrator.')
  }

  const updateDispute = async (dispute,e) => {
    e.preventDefault()
    if (!isAdmin||busy) return
    const form=new FormData(e.currentTarget)
    setBusy(true)
    const {error}=await supabase.from('order_disputes').update({
      status:String(form.get('status')),admin_response:String(form.get('response')||'').trim()||null,
      updated_at:new Date().toISOString()
    }).eq('id',dispute.id)
    setBusy(false)
    if (error) { notify(error.message); return }
    await refreshDisputes(session)
    notify(lang==='fr'?'Dossier mis à jour.':'Dispute updated.')
  }

  useEffect(() => {
    loadConversationMessages(activeConversationId)
  },[activeConversationId])

  useEffect(() => {
    const thread=conversationThreadRef.current
    if (thread) thread.scrollTop=thread.scrollHeight
  },[conversationMessages,activeConversationId])

  const submitAuth = async e => {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') || '').trim().toLowerCase()
    const password = String(form.get('password') || '')
    const phone = authMode === 'register' ? normalizePhone(form.get('phone')) : ''
    if (authMode === 'register' && !isValidPhone(phone)) { notify(t.invalidPhone); return }
    if (authMode === 'register' && password.length < 8) { notify(t.passwordRule); return }
    if (!isValidEmail(email)) { notify(t.invalidEmail); return }
    setBusy(true)
    try {
      let result
      if (authMode === 'register') {
        result = await supabase.auth.signUp({email,password,options:{data:{full_name:String(form.get('full_name') || '').trim(),phone}}})
        if (!result.error && !result.data.session) notify(t.authHint)
      } else {
        result = await supabase.auth.signInWithPassword({email,password})
      }
      if (result.error) {
        const code = result.error.code || ''
        const message = String(result.error.message || '').toLowerCase()
        if (code === '23505' || message.includes('duplicate key') || message.includes('unique constraint')) notify(t.phoneDuplicate)
        else if (code === 'over_email_send_rate_limit' || message.includes('email rate limit exceeded')) notify(t.emailLimit)
        else if (code === 'email_not_confirmed') notify(t.authHint)
        else if (code === 'invalid_credentials') notify(lang === 'fr' ? 'Adresse e-mail ou mot de passe incorrect.' : 'Email or password is incorrect.')
        else notify(result.error.message || t.error)
        return
      }
      if (authMode === 'login' && !result.data.session) { notify(t.authNetwork); return }
      if (authMode === 'login' || result.data.session) {
        setModal('')
        notify(t.success)
        await refreshAccount(result.data.session)
      }
    } catch (error) {
      console.error('Authentication error:', error)
      notify(t.authNetwork)
    } finally {
      setBusy(false)
    }
  }

  const submitVendor = async e => {
    e.preventDefault()
    if (!session) { setAuthMode('login'); setModal('auth'); return }
    setBusy(true)
    const f=new FormData(e.currentTarget)
    const wavePhone=normalizePhone(f.get('wave_phone'))
    const maxitPhone=normalizePhone(f.get('maxit_phone'))
    if (!wavePhone && !maxitPhone) { setBusy(false); notify(lang==='fr'?'Ajoutez au moins un numéro Wave ou Max it.':'Add at least one Wave or Max it payment number.'); return }
    if ((wavePhone && !isValidPhone(wavePhone)) || (maxitPhone && !isValidPhone(maxitPhone))) { setBusy(false); notify(t.invalidPhone); return }
    const {error}=await supabase.from('vendors').insert({owner_id:session.user.id,store_name:f.get('store_name'),description:f.get('description'),vendor_type:f.get('vendor_type'),contact_phone:f.get('contact_phone'),wave_phone:wavePhone||null,maxit_phone:maxitPhone||null})
    setBusy(false)
    if (error) notify(error.message); else { notify(t.vendorPending); setModal(''); await refreshAccount(session) }
  }

  const submitProduct = async e => {
    e.preventDefault()
    if (!vendor || vendor.status!=='approved') { notify(t.vendorPending); return }
    setBusy(true)
    const f=new FormData(e.currentTarget)
    const image=f.get('image')
    let imagePath=null
    if (image instanceof File && image.size>0) {
      if (!['image/jpeg','image/png','image/webp'].includes(image.type) || image.size>5*1024*1024) { setBusy(false); notify(lang==='fr'?'Image invalide (JPG, PNG ou WebP, 5 Mo maximum).':'Choose a JPG, PNG or WebP image up to 5 MB.'); return }
      const ext=image.type==='image/png'?'png':image.type==='image/webp'?'webp':'jpg'
      const objectPath=session.user.id+'/'+crypto.randomUUID()+'.'+ext
      const upload=await supabase.storage.from('product-images').upload(objectPath,image,{contentType:image.type,cacheControl:'3600',upsert:false})
      if (upload.error) { setBusy(false); notify(upload.error.message); return }
      imagePath=supabase.storage.from('product-images').getPublicUrl(objectPath).data.publicUrl
    }
    const payload={vendor_id:vendor.id,title:f.get('title'),description:f.get('description'),price_xof:Number(f.get('price_xof')),stock_quantity:Number(f.get('stock_quantity')),category_id:f.get('category_id') || null,status:'pending_review'}
    if (imagePath) payload.image_path=imagePath
    const result=editProductId
      ? await supabase.from('products').update(payload).eq('id',editProductId).select('id').maybeSingle()
      : await supabase.from('products').insert({...payload,image_path:imagePath}).select('id').maybeSingle()
    setBusy(false)
    if (result.error) notify(result.error.message)
    else if (!result.data) notify(lang==='fr'?'Produit introuvable ou modification non autorisée.':'Product not found or editing is not permitted.')
    else { notify(editProductId?(lang==='fr'?'Produit modifié et renvoyé en validation.':'Product updated and resubmitted for review.'):t.productPending); setEditProductId(null); setModal(''); await refreshAccount(session) }
  }

  const reviewVendor = async (id,status) => {
    if (!isAdmin || reviewingVendorId) return
    setReviewingVendorId(id)
    try {
      const {data:updated,error} = await supabase
        .from('vendors')
        .update({status})
        .eq('id',id)
        .eq('status','pending')
        .select('id,owner_id,store_name,status')
        .maybeSingle()
      if (error) throw error
      if (!updated) {
        await refreshAdminQueue()
        notify(lang==='fr'?'Demande introuvable ou déjà traitée. Actualisez la liste.':'This request was not updated. It may already have been processed; the list has been refreshed.')
        return
      }
      const decisionBody=status==='approved'
        ? `Your seller application for “${updated.store_name}” has been APPROVED. You are officially recognized as a Seller ✅ Your DAUST SHOP seller workspace is now active. You can upload, describe, edit and manage your products from your account. Add your Wave or Max it payment number in your seller dashboard if it is not set yet.`
        : `Your seller application for “${updated.store_name}” has been REJECTED. Your account remains a regular customer account. You may contact the DAUST SHOP administration if you need clarification.`
      const messageResult=await supabase.from('admin_messages').insert({sender_id:session.user.id,recipient_id:updated.owner_id,body:decisionBody})
      if (messageResult.error) {
        notify((status==='approved'?'Seller approved, but the feedback message could not be sent: ':'Decision saved, but the requester could not be notified: ')+messageResult.error.message)
      } else {
        notify(status==='approved'?'Seller approved and requester notified.':'Application rejected and requester notified.')
      }
      await refreshMarketplace()
      await refreshAccount(session)
    } catch (error) {
      console.error('Seller decision failed:',error)
      notify(error?.message || (lang==='fr'?'Échec de la décision. Réessayez.':'The decision could not be saved. Please try again.'))
    } finally {
      setReviewingVendorId(null)
      await refreshAdminQueue()
    }
  }
  const reviewProduct = async (id,status) => {
    setBusy(true)
    const {error} = await supabase.from('products').update({status}).eq('id',id)
    setBusy(false)
    if (error) notify(error.message || t.actionFailed)
    else { notify(status==='published'?t.productPublished:t.success); await refreshAdminQueue(); await refreshMarketplace(); if(session) await refreshAccount(session) }
  }

  const saveSellerPayments = async e => {
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const wavePhone=normalizePhone(f.get('wave_phone'))
    const maxitPhone=normalizePhone(f.get('maxit_phone'))
    if (!wavePhone && !maxitPhone) { notify('At least one payment number is required.'); return }
    if ((wavePhone&&!isValidPhone(wavePhone))||(maxitPhone&&!isValidPhone(maxitPhone))) { notify(t.invalidPhone); return }
    const {error}=await supabase.from('vendors').update({wave_phone:wavePhone||null,maxit_phone:maxitPhone||null}).eq('id',vendor.id)
    if (error) notify(error.message); else { notify('Seller payment details updated.'); await refreshAccount(session) }
  }
  const sendAdminMessage = async e => {
    e.preventDefault()
    if (!session) { openAuth('login'); return }
    const body=String(new FormData(e.currentTarget).get('message')||'').trim()
    if (!body) return
    setMessageBusy(true)
    const {error}=await supabase.from('admin_messages').insert({sender_id:session.user.id,recipient_id:adminUserId,body})
    setMessageBusy(false)
    if (error) notify(error.message); else { notify(lang==='fr'?'Message envoyé à l’administration.':'Message sent to the admin.'); setModal(''); await refreshAccount(session); if(isAdmin) await refreshAdminQueue() }
  }
  const replyToUser = async (e,recipientId) => {
    e.preventDefault()
    const body=String(new FormData(e.currentTarget).get('reply')||'').trim()
    if (!body) return
    setMessageBusy(true)
    const {error}=await supabase.from('admin_messages').insert({sender_id:session.user.id,recipient_id:recipientId,body})
    setMessageBusy(false)
    if (error) notify(error.message); else { notify(lang==='fr'?'Réponse envoyée dans la messagerie.':'Reply sent to the user inbox.'); await refreshAdminQueue() }
  }
  const openAuth = mode => { setAuthMode(mode); setModal('auth') }
  const catLabel = c => t[categoryKeys[c.slug]] || (lang==='fr'?c.name_fr:c.name_en)
  const cartCount = cart.reduce((n,p)=>n+p.qty,0)

  return <div className="app-shell">
    <div className="topline"><span>{t.campus}</span><span className="topline-right"><Globe2 size={13}/>{t.campusOnly}</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="DAUST SHOP home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}daust-shop-logo.svg`} alt="DAUST SHOP — Campus marketplace"/></a>
      <nav className={mobileMenu?'nav nav-open':'nav'}>
        <a href="#categories" onClick={()=>setMobileMenu(false)}>{t.categories}</a>
        <a href="#products" onClick={()=>setMobileMenu(false)}>{t.explore}</a>
        {isAdmin&&<button className="nav-link admin-nav-link" onClick={async()=>{await refreshAdminQueue();setModal('admin');setMobileMenu(false)}}><ShieldCheck size={15}/> {lang==='fr'?'Administration':'Admin dashboard'}</button>}
      </nav>
      <div className="header-actions">
        <label className="language-select"><Globe2 size={16}/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label={t.language}><option value="en">EN</option><option value="fr">FR</option></select><ChevronDown size={13}/></label>
        <button className="icon-btn basket-btn" onClick={()=>setModal('cart')} aria-label={t.cart}><ShoppingBag size={19}/>{cartCount>0&&<i>{cartCount}</i>}</button>
        {session ? <div className="account-menu"><button className="account-btn" onClick={async()=>{await refreshAccount(session);setModal('account')}}>{profile?.avatar_path?<img className="header-avatar" src={avatarUrl(profile.avatar_path)} alt=""/>:<UserRound size={17}/>}<span>{profile?.full_name?.split(' ')[0] || session.user.email?.split('@')[0]}</span><ChevronDown size={14}/></button></div> : <button className="btn btn-dark btn-small" onClick={()=>openAuth('login')}>{t.signIn}</button>}
        <button className="icon-btn mobile-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label={t.menu}>{mobileMenu?<X/>:<Menu/>}</button>
      </div>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"></span>{t.campus}</div><h1>{t.hero.split('\n').map((line,i)=><React.Fragment key={i}>{i>0&&<br/>}{line}</React.Fragment>)}</h1><p>{t.heroSub}</p>
          <a className="btn btn-orange" href="#products">{t.explore}<ArrowRight size={17}/></a>
          <div className="hero-proof"><span className="proof-avatars"><i> D </i><i> S </i><i> + </i></span><span>{t.campusOnly}</span></div>
        </div>
        <div className="hero-art"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-card art-card-main"><div className="art-card-top"><span>DAUST MARKET</span><span className="live-dot">● LIVE</span></div><div className="art-bag"><ShoppingBag size={76} strokeWidth={1.2}/></div><div className="art-card-bottom"><b>Campus finds.</b><span>Student to student.</span></div></div><div className="float-tag float-tag-one"><BookOpen size={17}/><span>Study essentials</span></div><div className="float-tag float-tag-two"><Utensils size={17}/><span>Food & drinks</span></div><div className="float-spark">✳</div></div>
      </section>

      <section className="search-section"><div className="search-box"><Search size={20}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search}/><button onClick={()=>document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}>{t.explore}</button></div><div className="search-caption"><span><span className="tiny-dot"></span> {t.campusOnly}</span><span>DAUST · SENEGAL</span></div></section>

      <section className="content-section" id="categories"><div className="section-heading"><div><div className="section-kicker">01 / DISCOVER</div><h2>{t.categories}</h2></div><span className="section-note">A little bit of everything.</span></div>
        <div className="category-grid">
          {categories.map(c=>{const Icon=categoryIcons[c.slug]||Grid2X2;return <button className={'category-tile '+(activeCategory===c.id?'category-active':'')} key={c.id} onClick={()=>{setActiveCategory(c.id);document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}}><span className="category-icon"><Icon size={23}/></span><b>{catLabel(c)}</b><ArrowRight size={16} className="category-arrow"/></button>})}
          <button className={'category-tile '+(activeCategory==='all'?'category-active':'')} onClick={()=>setActiveCategory('all')}><span className="category-icon"><Grid2X2 size={23}/></span><b>{t.all}</b><ArrowRight size={16} className="category-arrow"/></button>
        </div>
      </section>

      <section className="content-section products-section" id="products"><div className="section-heading"><div><div className="section-kicker">02 / THE MARKET</div><h2>{t.featured}</h2></div><button className="filter-reset" onClick={()=>{setActiveCategory('all');setSearch('')}}><SlidersHorizontal size={15}/>{t.all}</button></div>
        {loading?<div className="loading-state">{t.loading}</div>:visibleProducts.length===0?<div className="empty-state"><div className="empty-icon"><ShoppingBag size={30}/></div><h3>{search?t.emptySearch:t.noProducts}</h3><p>{search?'':t.noProductsSub}</p><button className="btn btn-outline" onClick={()=>setModal(vendor?.status==='approved'?'sellerDashboard':'vendor')}>{vendor?.status==='approved'?t.dashboard:t.vendor}<ArrowRight size={16}/></button></div>:<div className="product-grid">{visibleProducts.map(p=><article className={'product-card '+(isOwnProduct(p)?'own-product-card':'')} key={p.id} onClick={()=>isOwnProduct(p)&&editOwnProduct(p)} onKeyDown={e=>{if(isOwnProduct(p)&&(e.key==='Enter'||e.key===' ')){e.preventDefault();editOwnProduct(p)}}} role={isOwnProduct(p)?'button':undefined} tabIndex={isOwnProduct(p)?0:undefined}><div className="product-image">{p.image_path?<img src={p.image_path} alt={p.title} onError={e=>{e.currentTarget.style.display='none'}}/>:<div className="image-placeholder"><ShoppingBag size={35}/><span>DAUST SHOP</span></div>}<button className={'favorite-btn '+(favorites.includes(p.id)?'is-favorite':'')} onClick={e=>{e.stopPropagation();toggleFavorite(p)}} aria-label={t.favorites}><Heart size={18} fill={favorites.includes(p.id)?'currentColor':'none'}/></button></div><div className="product-info"><span className="product-vendor seller-identity">{p.public_profile?.avatar_path?<img className="seller-avatar" src={avatarUrl(p.public_profile.avatar_path)} alt=""/>:<span className="seller-avatar seller-avatar-empty"><UserRound size={12}/></span>}<span>{p.vendors?.store_name||p.public_profile?.full_name||'DAUST seller'}</span></span><h3>{p.title}</h3><p className="product-description">{p.description||' '}</p>{(p.vendors?.contact_phone||p.vendors?.wave_phone||p.vendors?.maxit_phone)&&<div className="product-payment">{p.vendors?.contact_phone&&<span>Contact: {p.vendors.contact_phone}</span>}{p.vendors?.wave_phone&&<span>Wave: {p.vendors.wave_phone}</span>}{p.vendors?.maxit_phone&&<span>Max it: {p.vendors.maxit_phone}</span>}</div>}<div className="product-bottom"><div><b>{money(p.price_xof)}</b>{productRatings[p.id]&&<><small className="product-rating">★ { (productRatings[p.id].sum/productRatings[p.id].count).toFixed(1)} · {productRatings[p.id].count}</small><button className="text-review-link" onClick={e=>{e.stopPropagation();openProductReviews(p)}}>{lang==='fr'?'Voir les avis':'Read reviews'}</button></>}</div><button disabled={!isOwnProduct(p)&&Number(p.stock_quantity||0)<1} onClick={e=>{e.stopPropagation();isOwnProduct(p)?editOwnProduct(p):addToCart(p)}} aria-label={isOwnProduct(p)?(lang==='fr'?'Modifier le produit':'Edit product'):Number(p.stock_quantity||0)<1?t.outOfStock:t.add}>{isOwnProduct(p)?(lang==='fr'?'Modifier':'Edit'):Number(p.stock_quantity||0)<1?t.outOfStock:<Plus size={17}/>}</button></div>{!isOwnProduct(p)&&<button className="btn btn-outline btn-full product-contact-btn" disabled={busy} onClick={e=>{e.stopPropagation();openSellerConversation(p)}}><MessageCircle size={15}/>{t.contactSeller}</button>}</div></article>)}</div>}
      </section>

      {vendor?.status==='approved'?<section className="seller-banner"><div className="seller-icon"><Store size={29}/></div><div><span className="section-kicker">DAUST SHOP SELLER</span><h2>{vendor.store_name}</h2><p>{lang==='fr'?'Votre boutique est active. Gérez vos produits et consultez vos statistiques.':'Your seller account is active. Manage your products and view your store analytics.'}</p></div><button className="btn btn-light" onClick={()=>setModal('sellerDashboard')}>{t.openSellerDashboard}<ArrowRight size={16}/></button></section>:<section className="seller-banner"><div className="seller-icon"><Store size={29}/></div><div><span className="section-kicker">GROW WITH THE COMMUNITY</span><h2>{t.vendor}</h2><p>{t.vendorSub}</p></div><button className="btn btn-light" onClick={()=>setModal('vendor')}>{t.apply}<ArrowRight size={16}/></button></section>}
    </main>
    <section className="contact-payments" aria-label="DAUST SHOP support">
      <div className="contact-heading"><span className="section-kicker">{lang==='fr'?'BESOIN D’AIDE ?':'NEED HELP?'}</span><h2>{lang==='fr'?'Contactez-nous':'Contact us'}</h2></div>
      <div className="contact-actions support-actions">
        <a className="contact-action whatsapp-action" href="https://wa.me/221771038889" target="_blank" rel="noreferrer"><span className="contact-symbol"><img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="WhatsApp logo" style={{width:'100%',height:'100%',objectFit:'contain'}}/></span><span><b>WhatsApp</b><small>{lang==='fr'?'Contacter le support sur WhatsApp':'Contact support on WhatsApp'}</small></span><ArrowRight size={17}/></a>
        <button type="button" className="contact-action inapp-contact-action" onClick={()=>setModal('contactAdmin')}><span className="contact-symbol"><MessageCircle size={23}/></span><span><b>Inbox</b><small>{lang==='fr'?'Messagerie privée dans DAUST SHOP':'Private in-platform messages'}</small></span><ArrowRight size={17}/></button>
      </div>
    </section>
    <footer className="footer"><a className="brand footer-brand" href="#home" aria-label="DAUST SHOP home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}daust-shop-logo.svg`} alt="DAUST SHOP — Campus marketplace"/></a><span>© {new Date().getFullYear()} DAUST SHOP · {t.campusOnly}</span><a href="#home">Back to top ↑</a></footer>

    {notice&&<div className="toast" role="status">{notice}</div>}
    {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal('')}}><section className="modal">
      <button className="modal-close" onClick={()=>setModal('')} aria-label={t.close}><X size={20}/></button>
      {modal==='contactAdmin'&&<><div className="modal-mark"><MessageCircle/></div><div className="section-kicker">DAUST SHOP SUPPORT</div><h2>{lang==='fr'?'Contacter l’administration':'Message the admin'}</h2><p className="modal-sub">{lang==='fr'?'Envoyez votre message directement à l’administrateur.':'Send a private message directly to the DAUST SHOP administrator.'}</p>{!session&&<p className="fine-print">{lang==='fr'?'Connectez-vous pour envoyer un message.':'Sign in to send an in-platform message.'}</p>}<form className="form-stack" onSubmit={sendAdminMessage}><label>{lang==='fr'?'Votre message':'Your message'}<textarea name="message" rows="5" maxLength="3000" required placeholder={lang==='fr'?'Écrivez votre message…':'Write your message…'}/></label><button className="btn btn-orange btn-full" disabled={messageBusy||!session}>{messageBusy?'…':lang==='fr'?'Envoyer le message':'Send message'}<ArrowRight size={16}/></button></form><a className="btn btn-outline btn-full" href="https://wa.me/221771038889" target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></>}
      {modal==='auth'&&<><div className="modal-mark">DS</div><div className="section-kicker">{t.campus}</div><h2>{authMode==='login'?t.welcome:t.join}</h2><p className="modal-sub">{authMode==='login'?t.signIn:t.create}</p><div className="auth-tabs"><button className={authMode==='login'?'tab-active':''} onClick={()=>setAuthMode('login')}>{t.loginTab}</button><button className={authMode==='register'?'tab-active':''} onClick={()=>setAuthMode('register')}>{t.registerTab}</button></div><form onSubmit={submitAuth} className="form-stack">{authMode==='register'&&<><label>{t.fullName}<input name="full_name" required minLength="2"/></label><label>{t.phone}<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+221 77 123 45 67"/></label></>}<label>{t.email}<input name="email" type="email" required autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck="false" placeholder="name@gmail.com"/></label><label>{t.password}<input name="password" type="password" required minLength={authMode==='register'?8:1} autoComplete={authMode==='login'?'current-password':'new-password'}/></label><button className="btn btn-orange btn-full" disabled={busy}>{busy?'…':authMode==='login'?t.signIn:t.signUp}<ArrowRight size={16}/></button></form><p className="fine-print">{authMode==='register'?t.passwordRule:t.authHint}</p></>}

      {modal==='vendor'&&<><div className="modal-mark"><Store/></div><div className="section-kicker">SELL ON CAMPUS</div><h2>{t.vendor}</h2><p className="modal-sub">{t.vendorSub}</p>{vendor?<div className="status-panel"><b>{vendor.store_name}</b>{vendor.status==='approved'&&<strong className="seller-recognition">You are officially recognized as a Seller ✅</strong>}<span>{t.status}: <strong>{vendor.status}</strong></span>{(vendor.wave_phone||vendor.maxit_phone)&&<span>Payments: {vendor.wave_phone&&'Wave '+vendor.wave_phone} {vendor.maxit_phone&&' · Max it '+vendor.maxit_phone}</span>}{(vendor.status==='approved'||vendor.status==='pending')&&<><form className="payment-method-fields" onSubmit={saveSellerPayments}><b>Manage seller payment methods</b><label>Wave phone<input name="wave_phone" type="tel" defaultValue={vendor.wave_phone||''} placeholder="+221 77 123 45 67"/></label><label>Max it phone<input name="maxit_phone" type="tel" defaultValue={vendor.maxit_phone||''} placeholder="+221 77 123 45 67"/></label><small>You can use the same number for both or different numbers.</small><button className="btn btn-outline btn-full">Save payment methods</button></form>{vendor.status==='approved'&&<button className="btn btn-orange btn-full" onClick={()=>setModal('addProduct')}><Plus size={17}/>{t.addProduct}</button>}</>}<button className="btn btn-outline btn-full" onClick={()=>setModal('account')}>{t.dashboard}</button></div>:<form onSubmit={submitVendor} className="form-stack"><label>{t.storeName}<input name="store_name" required/></label><label>{t.vendorType}<select name="vendor_type"><option value="student_vendor">{t.studentVendor}</option><option value="cafeteria">{t.cafeteria}</option></select></label><label>{t.description}<textarea name="description" rows="3"/></label><label>{t.phone}<input name="contact_phone" type="tel"/></label><div className="payment-method-fields"><b>{lang==='fr'?'Moyens de paiement (au moins un requis)':'Seller payment methods (at least one required)'}</b><label>Wave phone<input name="wave_phone" type="tel" placeholder="+221 77 123 45 67"/></label><label>Max it phone<input name="maxit_phone" type="tel" placeholder="+221 77 123 45 67"/></label><small>{lang==='fr'?'Vous pouvez utiliser le même numéro ou deux numéros différents.':'You may use the same phone number for both, or separate numbers.'}</small></div><button className="btn btn-orange btn-full" disabled={busy}>{busy?'…':t.apply}<ArrowRight size={16}/></button></form>}</>}

      {modal==='sellerDashboard'&&vendor?.status==='approved'&&<><div className="modal-mark"><Store/></div><div className="section-kicker">SELLER WORKSPACE</div><h2>{vendor.store_name}</h2><p className="modal-sub">{t.sellerOverview} · {lang==='fr'?'Votre espace de gestion':'Your store management space'}</p><div className="seller-stats"><div><b>{myProducts.length}</b><small>{t.totalProducts}</small></div><div><b>{myProducts.filter(p=>p.status==='published').length}</b><small>{t.liveProducts}</small></div><div><b>{myProducts.filter(p=>p.status==='pending_review').length}</b><small>{t.awaitingReview}</small></div><div><b>{myProducts.filter(p=>p.status==='rejected').length}</b><small>{t.rejectedProducts}</small></div><div><b>{myProducts.reduce((n,p)=>n+Number(p.stock_quantity||0),0)}</b><small>{t.totalStock}</small></div></div><div className="seller-dashboard-actions"><button className="btn btn-outline btn-full" onClick={()=>setModal('messages')}><MessageCircle size={16}/>{t.marketplaceMessages} ({marketplaceConversations.length})</button><button className="btn btn-orange btn-full" onClick={()=>{setEditProductId(null);setReplaceProductImage(false);setModal('addProduct')}}><Plus size={17}/>{t.addProduct}</button><button className="btn btn-outline btn-full" onClick={()=>setModal('account')}>{lang==='fr'?'Mon compte':'My account'}</button></div><h3 className="mini-heading">{t.sellerOrders} ({sellerOrders.length})</h3>{sellerOrders.length===0?<p className="fine-print">{t.noOrders}</p>:sellerOrders.map(order=><div className="order-card" key={order.id}><div><b>{order.customer_name||'Customer'}</b><small>{order.items.map(item=>item.title+' × '+item.qty).join(' · ')} · {money(order.total_xof)} · {order.payment_method==='wave'?'Wave':'Max it'}: {order.payment_phone}</small></div><strong>{orderStatusLabel(order)}</strong><small>{t.paymentLabel}: {paymentStatusLabel(order)}</small>{order.payment_status==='customer_says_paid'&&<button className="btn btn-orange" disabled={busy} onClick={()=>confirmSellerPayment(order)}>{t.confirmReceived}</button>}{order.order_status==='pending'&&<div className="payment-instruction-actions"><button className="btn btn-orange" disabled={busy} onClick={()=>updateOrderStatus(order,'confirmed')}>{t.acceptOrder}</button><button className="btn btn-outline" disabled={busy} onClick={()=>updateOrderStatus(order,'cancelled')}>{t.declineOrder}</button></div>}{order.order_status==='confirmed'&&order.payment_status==='received'&&<button className="btn btn-orange" disabled={busy} onClick={()=>updateOrderStatus(order,'preparing')}>{t.startPreparing}</button>}{order.order_status==='confirmed'&&order.payment_status==='awaiting_customer'&&<button className="btn btn-outline" disabled={busy} onClick={()=>updateOrderStatus(order,'cancelled')}>{t.cancelOrder}</button>}{order.order_status==='preparing'&&<div className="payment-instruction-actions"><button className="btn btn-orange" disabled={busy} onClick={()=>updateOrderStatus(order,'ready_for_pickup')}>{t.markReady}</button><button className="btn btn-outline" disabled={busy} onClick={()=>updateOrderStatus(order,'shipped')}>{t.markShipped}</button></div>}{order.order_status!=='cancelled'&&<button className="btn btn-outline" onClick={()=>openOrderDispute(order,true)}>{t.reportProblem}</button>}</div>)}<h3 className="mini-heading">{t.myProducts} ({myProducts.length})</h3>{myProducts.length===0?<p className="fine-print">{t.noProductsSub}</p>:myProducts.map(p=><div className="seller-product-row" key={p.id}><div>{p.image_path?<img src={p.image_path} alt={p.title}/>:<span className="seller-product-placeholder"><Package size={19}/></span>}<span><b>{p.title}</b><small>{money(p.price_xof)} · {lang==='fr'?'Stock':'Stock'}: {p.stock_quantity??0} · {p.status}</small></span></div>{<button className="btn btn-outline" onClick={()=>{setEditProductId(p.id);setReplaceProductImage(false);setModal('addProduct')}}>{lang==='fr'?'Modifier':'Edit'}</button>}</div>)}<form className="payment-method-fields" onSubmit={saveSellerPayments}><b>{lang==='fr'?'Moyens de paiement':'Seller payment methods'}</b><label>Wave phone<input name="wave_phone" type="tel" defaultValue={vendor.wave_phone||''}/></label><label>Max it phone<input name="maxit_phone" type="tel" defaultValue={vendor.maxit_phone||''}/></label><button className="btn btn-outline btn-full">{lang==='fr'?'Enregistrer':'Save payment methods'}</button></form></>}

      {modal==='addProduct'&&(()=>{const editing=myProducts.find(p=>p.id===editProductId);return <><div className="section-kicker">SELLER SPACE</div><h2>{editing?(lang==='fr'?'Modifier le produit':'Edit product'):t.addProduct}</h2><form onSubmit={submitProduct} className="form-stack"><label>{t.productTitle}<input name="title" defaultValue={editing?.title||''} required maxLength="100"/></label><label>{t.productDesc}<textarea name="description" defaultValue={editing?.description||''} rows="3"/></label>{editing?.image_path&&<div className="current-product-image"><img src={editing.image_path} alt={editing.title}/><div><b>{lang==='fr'?'Photo actuelle':'Current photo'}</b><button type="button" className="btn btn-outline" onClick={()=>setReplaceProductImage(v=>!v)}><ImagePlus size={15}/>{replaceProductImage?(lang==='fr'?'Annuler le remplacement':'Keep current photo'):(lang==='fr'?'Remplacer la photo':'Replace photo')}</button></div></div>}{(!editing?.image_path||replaceProductImage)&&<label><span><ImagePlus size={15}/> {lang==='fr'?'Choisir une nouvelle photo':'Choose a new photo'}</span><input name="image" type="file" accept="image/jpeg,image/png,image/webp" required={!editing?.image_path}/></label>}<small className="fine-print">JPG, PNG or WebP · max 5 MB. {editing?.image_path?(lang==='fr'?'La photo actuelle sera conservée sauf si vous la remplacez.':'Your current photo stays unless you choose to replace it.'):''}</small><div className="form-row"><label>{t.price}<input name="price_xof" type="number" min="1" step="1" defaultValue={editing?.price_xof??''} required/></label><label>{t.stock}<input name="stock_quantity" type="number" min="0" step="1" defaultValue={editing?.stock_quantity??''} required/></label></div><label>{t.category}<select name="category_id" defaultValue={editing?.category_id||''}><option value="">—</option>{categories.map(c=><option value={c.id} key={c.id}>{catLabel(c)}</option>)}</select></label><button className="btn btn-orange btn-full" disabled={busy}>{busy?'…':editing?(lang==='fr'?'Enregistrer et renvoyer':'Save & resubmit'):t.publish}<ArrowRight size={16}/></button></form></>})()}

      {modal==='checkout'&&<><div className="section-kicker">DAUST SHOP</div><h2>{t.choosePayment}</h2><p className="modal-sub">{t.checkoutNote}</p>{checkoutGroups.map(group=><div className="checkout-seller-group" key={group.vendorId}><b>{group.vendor.store_name||'DAUST seller'}</b><small>{group.items.map(item=>item.title+' × '+item.qty).join(' · ')}</small><div className="checkout-methods"><label><input type="radio" name={'payment-'+group.vendorId} checked={checkoutMethods[group.vendorId]==='wave'} disabled={!group.vendor.wave_phone} onChange={()=>setCheckoutMethods(old=>({...old,[group.vendorId]:'wave'}))}/> Wave <small>{group.vendor.wave_phone||'Not available'}</small></label><label><input type="radio" name={'payment-'+group.vendorId} checked={checkoutMethods[group.vendorId]==='maxit'} disabled={!group.vendor.maxit_phone} onChange={()=>setCheckoutMethods(old=>({...old,[group.vendorId]:'maxit'}))}/> Max it <small>{group.vendor.maxit_phone||'Not available'}</small></label></div><b>{money(group.items.reduce((sum,item)=>sum+Number(item.price_xof)*item.qty,0))}</b></div>)}<button className="btn btn-orange btn-full" onClick={placeOrders} disabled={busy}>{busy?'…':t.placeOrders}<ArrowRight size={16}/></button><button className="btn btn-outline btn-full" onClick={()=>setModal('cart')}>{t.close}</button></>}

      {modal==='paymentInstructions'&&<><div className="section-kicker">DAUST SHOP</div><h2>{t.paymentInstructions}</h2><p className="modal-sub">{t.paymentPrompt}</p>{checkoutOrders.map(order=><div className="payment-instruction-card" key={order.id}><b>{order.company_name}</b><span>{order.payment_method==='wave'?'Wave':'Max it'} · {order.payment_phone}</span><strong>{money(order.total_xof)}</strong><small>{order.items.map(item=>item.title+' × '+item.qty).join(' · ')}</small><div className="payment-instruction-actions"><button className="btn btn-outline" onClick={()=>openPaymentApp(order.payment_method==='maxit'?'orange':'wave')}>{lang==='fr'?'Ouvrir l’application':'Open app'}</button>{order.payment_status==='awaiting_customer'&&order.order_status!=='cancelled'?<><button className="btn btn-orange" onClick={()=>markOrderPaid(order)}>{t.yesPaid}</button><button className="btn btn-outline" onClick={()=>{setModal('account');notify(t.awaitingPayment)}}>{t.notYet}</button></>:<span className={order.payment_status==='received'?'payment-received':'payment-waiting'}>{order.payment_status==='received'?t.paymentReceived:t.awaitingSeller}</span>}{order.payment_status==='received'&&<p className="payment-received-message">{t.chooseCompanyThanks} {order.company_name}!</p>}</div></div>)}</>}

      {modal==='cart'&&<><div className="section-kicker">DAUST SHOP</div><h2>{t.cart}</h2>{cart.length===0?<p className="modal-sub">{t.emptyCart}</p>:<><div className="cart-list">{cart.map(item=><div className="cart-row" key={item.id}><div><b>{item.title}</b><small>{money(item.price_xof)} × {item.qty}</small><div className="cart-quantity"><button type="button" aria-label="Decrease quantity" onClick={()=>setCart(old=>old.map(x=>x.id===item.id?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{item.qty}</span><button type="button" aria-label="Increase quantity" disabled={item.qty>=Number(item.stock_quantity??99)} onClick={()=>setCart(old=>old.map(x=>x.id===item.id?{...x,qty:Math.min(Number(x.stock_quantity??99),x.qty+1)}:x))}>+</button></div></div><button onClick={()=>setCart(old=>old.filter(x=>x.id!==item.id))}>{t.remove}</button></div>)}</div><div className="cart-total"><span>{t.subtotal}</span><b>{money(cart.reduce((n,p)=>n+Number(p.price_xof)*p.qty,0))}</b></div><button className="btn btn-orange btn-full" onClick={startCheckout}>{t.checkout}</button><p className="fine-print">{t.checkoutNote}</p></>}</>}

      {modal==='messages'&&<><div className="modal-mark"><MessageCircle/></div><div className="section-kicker">DAUST SHOP</div><h2>{t.marketplaceMessages}</h2><div className="marketplace-chat-layout"><aside className="conversation-list">{marketplaceConversations.length===0?<p className="fine-print">{t.noConversations}</p>:marketplaceConversations.map(conversation=><button type="button" className={'conversation-item '+(activeConversationId===conversation.id?'active':'')} key={conversation.id} onClick={()=>setActiveConversationId(conversation.id)}><span className="conversation-person">{conversationProfile(conversation)?.avatar_path?<img src={avatarUrl(conversationProfile(conversation).avatar_path)} alt=""/>:<span className="conversation-avatar-fallback"><UserRound size={13}/></span>}<b>{conversation.buyer_id===session?.user.id?conversation.seller_name:conversation.buyer_name}</b></span><small>{conversation.buyer_id===session?.user.id?'Seller':'Buyer'} · {new Date(conversation.updated_at).toLocaleDateString()}</small>{unreadConversations[conversation.id]>0&&<i className="unread-count">{unreadConversations[conversation.id]}</i>}</button>)}</aside><div className="conversation-panel">{marketplaceConversations.find(c=>c.id===activeConversationId)?<><div className="conversation-heading"><span className="conversation-person">{conversationProfile(marketplaceConversations.find(c=>c.id===activeConversationId))?.avatar_path?<img src={avatarUrl(conversationProfile(marketplaceConversations.find(c=>c.id===activeConversationId)).avatar_path)} alt=""/>:<span className="conversation-avatar-fallback"><UserRound size={13}/></span>}<b>{marketplaceConversations.find(c=>c.id===activeConversationId)?.buyer_id===session?.user.id?marketplaceConversations.find(c=>c.id===activeConversationId)?.seller_name:marketplaceConversations.find(c=>c.id===activeConversationId)?.buyer_name}</b></span><small>{lang==='fr'?'Conversation privée':'Private conversation'}</small></div><div className="conversation-thread" ref={conversationThreadRef}>{conversationMessages.map(message=><div className={'chat-bubble '+(message.sender_id===session?.user.id?'mine':'theirs')} key={message.id}><p>{message.body}</p><small>{new Date(message.created_at).toLocaleString()}</small></div>)}</div><form className="chat-compose" onSubmit={sendMarketplaceMessage}><textarea name="message" rows="2" maxLength="3000" required placeholder={t.writeMessage}/><button className="btn btn-orange" disabled={messageBusy}>{messageBusy?'…':t.sendMessage}</button></form></>:<div className="empty-chat"><MessageCircle size={28}/><p>{t.noConversations}</p></div>}</div></div></>}

      {modal==='productReviews'&&selectedReviewProduct&&<><div className="modal-mark">★</div><div className="section-kicker">DAUST SHOP</div><h2>{selectedReviewProduct.title}</h2><p className="modal-sub">{lang==='fr'?'Avis des acheteurs vérifiés':'Verified buyer reviews'}</p>{selectedProductReviews.length===0?<p className="fine-print">{lang==='fr'?'Aucun avis pour le moment.':'No reviews yet.'}</p>:selectedProductReviews.map((review,index)=><div className="product-review-row" key={index}><b>{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</b><small>{new Date(review.created_at).toLocaleDateString()}</small>{review.body&&<p>{review.body}</p>}<span>{lang==='fr'?'Achat vérifié':'Verified purchase'}</span></div>)}</>}

      {modal==='review'&&reviewOrder&&<><div className="modal-mark">★</div><div className="section-kicker">DAUST SHOP</div><h2>{t.leaveReview}</h2><p className="modal-sub">{reviewOrder.item.title}</p><form className="form-stack" onSubmit={submitProductReview}><label>{t.rating}<select name="rating" defaultValue="5" required><option value="5">★★★★★ — 5</option><option value="4">★★★★ — 4</option><option value="3">★★★ — 3</option><option value="2">★★ — 2</option><option value="1">★ — 1</option></select></label><label>{t.reviewText}<textarea name="body" rows="4" maxLength="1200"/></label><button className="btn btn-orange btn-full" disabled={busy}>{busy?'…':t.leaveReview}</button></form></>}

      {modal==='dispute'&&disputeOrder&&<><div className="modal-mark"><ShieldCheck/></div><div className="section-kicker">DAUST SHOP SUPPORT</div><h2>{t.dispute}</h2><p className="modal-sub">{disputeOrder.company_name} · {money(disputeOrder.total_xof)}</p><form className="form-stack" onSubmit={submitOrderDispute}><label>{t.disputeReason}<select name="reason" defaultValue="not_received" required><option value="not_received">{t.reasonNotReceived}</option><option value="wrong_item">{t.reasonWrongItem}</option><option value="damaged">{t.reasonDamaged}</option><option value="payment_issue">{t.reasonPayment}</option><option value="seller_unresponsive">{t.reasonUnresponsive}</option><option value="buyer_issue">{t.reasonBuyer}</option><option value="other">{t.reasonOther}</option></select></label><label>{t.details}<textarea name="details" rows="5" minLength="10" maxLength="3000" required placeholder={lang==='fr'?'Expliquez le problème (10 caractères minimum)…':'Explain the issue (at least 10 characters)…'}/></label><button className="btn btn-orange btn-full" disabled={busy}>{busy?'…':t.sendReport}</button></form></>}

      {modal==='account'&&<><div className="account-profile-head"><div className="account-avatar">{profile?.avatar_path?<img src={avatarUrl(profile.avatar_path)} alt="Profile"/>:<UserRound size={30}/>}</div><div className="account-profile-copy"><div className="section-kicker">MY DAUST SHOP</div><h2>{profile?.full_name||session?.user.email}</h2><p className="modal-sub">{session?.user.email}{profile?.phone?' · '+profile.phone:''}</p></div></div><button className="btn btn-outline btn-full profile-edit-trigger" onClick={()=>setModal('editProfile')}>{lang==='fr'?'Modifier le profil':'Edit profile'} <ArrowRight size={15}/></button>{vendor&&<div className="status-panel"><b>{vendor.store_name}</b><span>{t.status}: <strong>{vendor.status}</strong></span>{(vendor.wave_phone||vendor.maxit_phone)&&<span>Payments: {vendor.wave_phone&&'Wave '+vendor.wave_phone} {vendor.maxit_phone&&' · Max it '+vendor.maxit_phone}</span>}{(vendor.status==='approved'||vendor.status==='pending')&&<form className="payment-method-fields" onSubmit={saveSellerPayments}><b>Seller payment methods</b><label>Wave phone<input name="wave_phone" type="tel" defaultValue={vendor.wave_phone||''}/></label><label>Max it phone<input name="maxit_phone" type="tel" defaultValue={vendor.maxit_phone||''}/></label><button className="btn btn-outline btn-full">Save payment methods</button></form>}{vendor.status==='approved'&&<button className="btn btn-orange btn-full" onClick={()=>setModal('addProduct')}><Plus size={16}/>{t.addProduct}</button>}</div>}<h3 className="mini-heading">{t.myProducts}</h3>{myProducts.length===0?<p className="fine-print">{t.noProductsSub}</p>:myProducts.map(p=><div className="cart-row" key={p.id}><div><b>{p.title}</b><small>{p.status}</small></div>{vendor?.status==='approved'&&<button className="btn btn-outline" onClick={()=>{setEditProductId(p.id);setModal('addProduct')}}>Edit</button>}</div>)}<button className="btn btn-outline btn-full" onClick={()=>setModal('messages')}><MessageCircle size={16}/>{t.marketplaceMessages} ({marketplaceConversations.length})</button><h3 className="mini-heading">{lang==='fr'?'Mes commandes':'My orders'} ({customerOrders.length})</h3>{customerOrders.length===0?<p className="fine-print">{t.noOrders}</p>:customerOrders.map(order=><div className="order-card" key={order.id}><div><b>{order.company_name}</b><small>{order.items.map(item=>item.title+' × '+item.qty).join(' · ')} · {money(order.total_xof)}</small></div><strong>{orderStatusLabel(order)}</strong><small>{t.paymentLabel}: {paymentStatusLabel(order)}</small>{order.payment_status==='awaiting_customer'&&order.order_status!=='cancelled'&&<button className="btn btn-orange" onClick={()=>{setCheckoutOrders([order]);setModal('paymentInstructions')}}>{t.yesPaid}</button>}{order.order_status==='pending'&&<button className="btn btn-outline" disabled={busy} onClick={()=>updateOrderStatus(order,'cancelled')}>{t.cancelOrder}</button>}{['ready_for_pickup','shipped'].includes(order.order_status)&&<button className="btn btn-orange" disabled={busy} onClick={()=>updateOrderStatus(order,'completed')}>{t.confirmDelivery}</button>}{order.order_status!=='cancelled'&&<div className="order-extra-actions">{order.order_status==='completed'&&order.payment_status==='received'&&order.items.filter(item=>!myReviews.some(r=>r.order_id===order.id&&r.product_id===item.product_id)).map(item=><button className="btn btn-outline" key={item.product_id} onClick={()=>{setReviewOrder({order,item});setModal('review')}}>{t.reviewPurchase}: {item.title}</button>)}<button className="btn btn-outline" onClick={()=>openOrderDispute(order,false)}>{t.reportProblem}</button></div>}{order.payment_status==='received'&&<p className="payment-received-message">{t.chooseCompanyThanks} {order.company_name}!</p>}</div>)}<h3 className="mini-heading">{t.dispute} ({orderDisputes.length})</h3>{orderDisputes.length===0?<p className="fine-print">{t.noDisputes}</p>:orderDisputes.map(dispute=><div className="order-card" key={dispute.id}><b>{disputeReasonLabel(dispute.reason)}</b><small>{dispute.details}</small><strong>{({open:t.disputeOpen,in_review:t.disputeReview,resolved:t.disputeResolved,rejected:t.disputeRejected})[dispute.status]}</strong>{dispute.admin_response&&<p>{t.adminResponse}: {dispute.admin_response}</p>}</div>)}<h3 className="mini-heading">{lang==='fr'?'Messages':'Messages'}</h3>{userMessages.length===0?<p className="fine-print">{lang==='fr'?'Aucun message pour le moment.':'No messages yet.'}</p>:userMessages.map(m=><div className="admin-message-row" key={m.id}><p>{m.body}</p><small>{m.sender_id===session?.user.id?'You':'DAUST SHOP Admin'} · {new Date(m.created_at).toLocaleString()}</small></div>)}<button className="btn btn-outline btn-full" onClick={()=>setModal('contactAdmin')}><MessageCircle size={16}/> {lang==='fr'?'Écrire à l’administration':'Message admin'}</button><button className="btn btn-outline btn-full" onClick={()=>setModal('admin')} hidden={!isAdmin}>{t.adminPanel}</button><button className="btn btn-outline btn-full signout-btn" onClick={signOut}><LogOut size={16}/>{t.signOut}</button></>}
      {modal==='editProfile'&&<><div className="modal-mark"><UserRound/></div><div className="section-kicker">DAUST SHOP</div><h2>{lang==='fr'?'Modifier le profil':'Edit profile'}</h2><p className="modal-sub">{lang==='fr'?'Votre photo et vos informations de profil seront visibles par les autres membres.':'Your profile picture and display name can be seen by other marketplace members.'}</p><div className="profile-photo-editor"><div className="profile-photo-preview">{profile?.avatar_path?<img src={avatarUrl(profile.avatar_path)} alt="Profile"/>:<UserRound size={32}/>}</div><div className="profile-photo-actions"><label className="btn btn-outline">{profile?.avatar_path?(lang==='fr'?'Remplacer la photo':'Replace picture'):(lang==='fr'?'Ajouter une photo':'Add a picture')}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadProfileAvatar} hidden/></label>{profile?.avatar_path&&<button type="button" className="text-review-link" onClick={removeProfileAvatar}>{lang==='fr'?'Supprimer la photo':'Remove picture'}</button>}<small>{lang==='fr'?'JPG, PNG ou WebP · 5 Mo maximum':'JPG, PNG or WebP · up to 5 MB'}</small></div></div>{profileCrop&&<div className="avatar-crop-panel"><div className="avatar-crop-heading"><b>{lang==='fr'?'Ajuster la photo':'Adjust your picture'}</b><span>{lang==='fr'?'Aperçu carré':'Square preview'}</span></div><div className="avatar-crop-stage"><img src={profileCrop.src} alt="Crop preview" style={{objectFit:'cover',objectPosition:cropX+'% '+cropY+'%',transform:'scale('+cropZoom+')'}}/></div><div className="avatar-crop-controls"><label>{lang==='fr'?'Zoom':'Zoom'}<input type="range" min="1" max="3" step="0.05" value={cropZoom} onChange={e=>setCropZoom(Number(e.target.value))}/></label><label>{lang==='fr'?'Horizontal':'Horizontal'}<input type="range" min="0" max="100" value={cropX} onChange={e=>setCropX(Number(e.target.value))}/></label><label>{lang==='fr'?'Vertical':'Vertical'}<input type="range" min="0" max="100" value={cropY} onChange={e=>setCropY(Number(e.target.value))}/></label></div><div className="avatar-crop-actions"><button type="button" className="btn btn-outline" onClick={()=>setProfileCrop(null)} disabled={profileSaving}>{lang==='fr'?'Annuler':'Cancel'}</button><button type="button" className="btn btn-orange" onClick={applyProfileCrop} disabled={profileSaving}>{profileSaving?(lang==='fr'?'Enregistrement…':'Applying…'):(lang==='fr'?'Appliquer la photo':'Apply picture')}</button></div></div>}<form className="form-stack" onSubmit={saveProfile}><label>{t.fullName}<input name="full_name" defaultValue={profile?.full_name||session?.user.user_metadata?.full_name||''} maxLength="80" required/></label><label>{t.phone}<input name="phone" type="tel" defaultValue={profile?.phone||''} maxLength="24"/></label><label>{t.email}<input value={session?.user.email||''} disabled readOnly/></label><button className="btn btn-orange btn-full" disabled={profileSaving}>{profileSaving?'…':lang==='fr'?'Enregistrer les modifications':'Save changes'}</button></form></>}
      {modal==='admin'&&isAdmin&&<><div className="modal-mark"><ShieldCheck/></div><div className="section-kicker">PRIVATE ADMIN WORKSPACE</div><h2>{lang==='fr'?'Tableau de bord administrateur':'Administrator dashboard'}</h2><p className="modal-sub">{lang==='fr'?'Vue réservée à l’administration.':'Private management view — only visible to the administrator.'}</p><div className="admin-stats"><div><b>{adminVendors.length}</b><small>{t.pendingVendors}</small></div><div><b>{adminProducts.length}</b><small>{t.pendingProducts}</small></div><div><b>{adminOrders.length}</b><small>{lang==='fr'?'Commandes':'All orders'}</small></div><div><b>{money(adminOrders.filter(o=>o.payment_status==='received').reduce((sum,o)=>sum+Number(o.total_xof||0),0))}</b><small>{lang==='fr'?'Paiements reçus':'Confirmed payments'}</small></div><div><b>{adminMessages.length}</b><small>{lang==='fr'?'Messages':'Inbox messages'}</small></div></div><h3 className="mini-heading">{lang==='fr'?'Toutes les commandes':'All orders'} ({adminOrders.length})</h3>{adminOrders.length===0?<p className="fine-print">{t.noOrders}</p>:adminOrders.map(order=><div className="order-card" key={order.id}><div><b>{order.company_name}</b><small>{order.customer_name||'Customer'} · {order.items.map(item=>item.title+' × '+item.qty).join(' · ')} · {money(order.total_xof)}</small></div><strong>{orderStatusLabel(order)}</strong><small>{t.paymentLabel}: {paymentStatusLabel(order)} · {new Date(order.created_at).toLocaleString()}</small></div>)}<h3 className="mini-heading">{t.dispute} ({adminDisputes.length})</h3>{adminDisputes.length===0?<p className="fine-print">{t.noDisputes}</p>:adminDisputes.map(dispute=><div className="order-card dispute-admin-card" key={dispute.id}><div><b>{dispute.orders?.company_name||'Order'} · {disputeReasonLabel(dispute.reason)}</b><small>{dispute.details} · {new Date(dispute.created_at).toLocaleString()}</small></div><strong>{({open:t.disputeOpen,in_review:t.disputeReview,resolved:t.disputeResolved,rejected:t.disputeRejected})[dispute.status]}</strong><form className="admin-reply-form" onSubmit={e=>updateDispute(dispute,e)}><label>{lang==='fr'?'Décision':'Case status'}<select name="status" defaultValue={dispute.status}><option value="open">{t.disputeOpen}</option><option value="in_review">{t.disputeReview}</option><option value="resolved">{t.disputeResolved}</option><option value="rejected">{t.disputeRejected}</option></select></label><textarea name="response" rows="2" maxLength="3000" defaultValue={dispute.admin_response||''} placeholder={t.adminResponse}/><button className="btn btn-orange" type="submit" disabled={busy}>{t.saveResolution}</button></form></div>)}<h3 className="mini-heading">{t.pendingVendors} ({adminVendors.length})</h3>{adminVendors.length===0?<p className="fine-print">{t.noPending}</p>:adminVendors.map(v=><div className="cart-row" key={v.id}><div><b>{v.store_name}</b><small>{v.vendor_type==='cafeteria'?t.cafeteria:t.studentVendor} · Contact: {v.contact_phone||'—'}<br/>Wave: {v.wave_phone||'—'} · Max it: {v.maxit_phone||'—'}</small></div><div className="review-actions"><button type="button" disabled={!!reviewingVendorId} onClick={()=>reviewVendor(v.id,'approved')}>{reviewingVendorId===v.id?'Saving…':t.approve}</button><button type="button" disabled={!!reviewingVendorId} onClick={()=>reviewVendor(v.id,'rejected')}>{reviewingVendorId===v.id?'Saving…':t.reject}</button></div></div>)}<h3 className="mini-heading">{t.pendingProducts} ({adminProducts.length})</h3>{adminProducts.length===0?<p className="fine-print">{t.noPending}</p>:adminProducts.map(p=><div className="cart-row" key={p.id}><div><b>{p.title}</b><small>{p.vendors?.store_name||'DAUST seller'} · {money(p.price_xof)}</small></div><div className="review-actions"><button disabled={busy} onClick={()=>reviewProduct(p.id,'published')}>{t.approve}</button><button disabled={busy} onClick={()=>reviewProduct(p.id,'rejected')}>{t.reject}</button></div></div>)}<h3 className="mini-heading">{lang==='fr'?'Boîte de réception':'Admin inbox'} ({adminMessages.length})</h3>{adminMessages.length===0?<p className="fine-print">{lang==='fr'?'Aucun message.':'No messages yet.'}</p>:adminMessages.map(m=><div className="admin-message-row" key={m.id}><p>{m.body}</p><small>From: {m.sender?.full_name||m.sender_id} {m.sender?.phone?`· ${m.sender.phone}`:''} · {new Date(m.created_at).toLocaleString()}</small><form className="admin-reply-form" onSubmit={e=>replyToUser(e,m.sender_id)}><textarea name="reply" rows="2" required placeholder={lang==='fr'?'Écrire une réponse…':'Write a reply…'}/><button className="btn btn-orange" type="submit" disabled={messageBusy}>{messageBusy?'…':lang==='fr'?'Envoyer la réponse':'Send reply'}</button></form></div>)}</>}
    </section></div>}
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
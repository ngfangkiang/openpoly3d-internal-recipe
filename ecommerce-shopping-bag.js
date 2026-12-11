// Asset: ecommerce_shopping_bag | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Boutique 3D shopping bag showcase with folded gussets, arched handles, optional plinth & gift bundle.

export const meta = {
    id: 'ecommerce_shopping_bag',
    name: 'Boutique 3D Shopping Bag',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ecommerce_bag', 'orbital_icon'],
    sceneTags: ['ecommerce', 'shopping', 'bag', 'boutique', 'retail', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_coral', options: ['boutique_coral', 'luxe_obsidian', 'mint_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagDepth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasGiftBundle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Boutique Coral Hero',
            values: { colorway: 'boutique_coral', accentColor: '', bagDepth: 0.34, hasPedestal: true, hasGiftBundle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Mint Carrier',
            values: { colorway: 'mint_studio', accentColor: '', bagDepth: 0.26, hasPedestal: false, hasGiftBundle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Luxe',
            values: { colorway: 'luxe_obsidian', accentColor: '', bagDepth: 0.44, hasPedestal: true, hasGiftBundle: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Showcase Edition',
            values: { colorway: 'luxe_obsidian', accentColor: '#00E5FF', bagDepth: 0.36, hasPedestal: true, hasGiftBundle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floor Boutique Gift Bag',
            values: { colorway: 'boutique_coral', accentColor: '#FF9E2C', bagDepth: 0.30, hasPedestal: false, hasGiftBundle: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ecommerce_gift_box', 'ecommerce_price_tag_badge', 'ecommerce_credit_card', 'ecommerce_delivery_parcel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_coral', 'luxe_obsidian', 'mint_studio'], 'boutique_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagDepth = clamp(options.bagDepth, 0.26, 0.44, 0.34);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasGiftBundle = options.hasGiftBundle !== undefined ? Boolean(options.hasGiftBundle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bagDepth, hasPedestal, hasGiftBundle, nightMode, scale: S });

    const PALETTES = {
        boutique_coral: {
            body: '#E05A52',
            gusset: '#BA3F39',
            metal: '#D4A24C',
            ribbon: '#FFF4E4',
            plinth: '#262A34',
            tissue: '#FFF8EE',
            gift: '#2F6FD6',
            glow: '#FF9E2C'
        },
        luxe_obsidian: {
            body: '#2C313C',
            gusset: '#1D212A',
            metal: '#D8AB54',
            ribbon: '#D4A24C',
            plinth: '#1E222B',
            tissue: '#F4E9D8',
            gift: '#C93B4B',
            glow: '#00E5FF'
        },
        mint_studio: {
            body: '#48A986',
            gusset: '#338467',
            metal: '#C8D2DC',
            ribbon: '#FFF7EC',
            plinth: '#27313A',
            tissue: '#F4FBF8',
            gift: '#E88B4D',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bagW = 0.62 * S;
    const bagH = 0.68 * S;
    const bagD = bagDepth * S;
    const bagTopW = bagW * 0.90;
    const bagTopD = bagD * 0.90;
    const plinthH = 0.14 * S;
    const footH = 0.022 * S;
    const bagBotY = hasPedestal ? (footH + plinthH - 0.008 * S) : (0.018 * S);
    const bagTopY = bagBotY + bagH;
    const cuffH = 0.105 * S;
    const cuffW = bagTopW + 0.022 * S;
    const cuffD = bagTopD + 0.022 * S;
    const handleH = 0.24 * S;

    const L = strictLayout({
        S,
        bagW,
        bagH,
        bagD,
        bagTopW,
        bagTopD,
        plinthW: Math.max(0.84 * S, bagW + 0.22 * S),
        plinthH,
        plinthD: Math.max(0.62 * S, bagD + 0.24 * S),
        footH,
        bagBotY,
        bagTopY,
        cuffH,
        cuffW,
        cuffD,
        grommetY: bagTopY - cuffH * 0.48,
        handleSpan: bagTopW * 0.28,
        handleH,
        topAnchorY: bagTopY + handleH + (hasGiftBundle ? 0.16 * S : 0.10 * S),
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_bag_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.04, hdrClearcoat: 0.30, microKind: 'cloth_fold'
    });
    const matGusset = makeMat('mat_bag_gusset', 'secondary_trim', {
        color: pal.gusset, roughness: 0.56, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_bag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRibbon = makeMat('mat_bag_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matTissue = makeMat('mat_bag_tissue', 'cloth_accent', {
        color: pal.tissue, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGift = makeMat('mat_bag_gift', 'primary_surface', {
        color: pal.gift, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matPlinth = makeMat('mat_bag_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matAcrylic = makeMat('mat_bag_acrylic', 'glass_clear', {
        color: '#E6F4FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_bag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bag_body) matByName.mat_bag_body.color.set(p.body);
        if (matByName.mat_bag_gusset) matByName.mat_bag_gusset.color.set(p.gusset);
        if (matByName.mat_bag_metal) matByName.mat_bag_metal.color.set(p.metal);
        if (matByName.mat_bag_ribbon) matByName.mat_bag_ribbon.color.set(p.ribbon);
        if (matByName.mat_bag_tissue) matByName.mat_bag_tissue.color.set(p.tissue);
        if (matByName.mat_bag_gift) matByName.mat_bag_gift.color.set(p.gift);
        if (matByName.mat_bag_plinth) matByName.mat_bag_plinth.color.set(p.plinth);
        if (matByName.mat_bag_glow) {
            matByName.mat_bag_glow.color.set(g);
            setDayEmissive(matByName.mat_bag_glow, g, 0.30);
            setNightEmissive(matByName.mat_bag_glow, g, 1.45);
        }
    });

    // ---- 1. Studio Pedestal (Optional Structure) ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'bag_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.038 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'bag_plinth_trim_ring',
            makeRoundedBox(L.plinthW * 0.90, 0.020 * S, L.plinthD * 0.88, 0.010 * S, 2, 2.55),
            matMetal
        );
        plinthTrim.position.set(0, L.bagBotY + 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`bag_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'bag_plinth_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bag_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BOUTIQUE EDITION', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('LIMITED COLLECTION', w * 0.5, h * 0.74, w - 80);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('bag_plinth_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Main Bag Body, Base, Folded Top Cuff & Hollow Cavity ----
    const bagBody = markNamedPart(makeMesh(
        'bag_body',
        makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.042 * S, { segments: 3, smoothness: 2.5, taper: 0.90, taperAnchor: 'bottom' }),
        matBody
    ));
    bagBody.position.set(0, L.bagBotY + L.bagH * 0.5, 0);
    animGroup.add(bagBody);

    const bagBasePad = makeMesh(
        'bag_base_pad',
        makeRoundedBox(L.bagW * 0.94, 0.028 * S, L.bagD * 0.92, 0.010 * S, 2, 2.5),
        matGusset
    );
    bagBasePad.position.set(0, L.bagBotY + 0.014 * S, 0);
    animGroup.add(bagBasePad);

    const rBaseStud = 0.022 * S;
    const baseStudGeo = new THREE.CylinderGeometry(rBaseStud, rBaseStud * 0.85, 0.020 * S, 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`bag_base_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseStudGeo, matMetal);
            stud.position.set(sx * (L.bagW * 0.36), L.bagBotY - 0.004 * S, sz * (L.bagD * 0.32));
            animGroup.add(stud);
        }
    }
    baseStudGeo.dispose();

    const topCuff = markNamedPart(makeMesh(
        'bag_top_cuff',
        makeRoundedBox(L.cuffW, L.cuffH, L.cuffD, 0.016 * S, 2, 2.55),
        matGusset
    ));
    topCuff.position.set(0, L.bagTopY - L.cuffH * 0.46, 0);
    animGroup.add(topCuff);

    const topCavity = makeMesh(
        'bag_top_cavity',
        makeRecessedPanel(L.bagTopW * 0.88, 0.068 * S, L.bagTopD * 0.78, 0.024 * S, 0.052 * S, 0.006 * S, { upAxis: '+y' }),
        matPlinth
    );
    topCavity.position.set(0, L.bagTopY - 0.016 * S, 0);
    animGroup.add(topCavity);

    // ---- 3. Side Gusset Fold Panels, Creases & Lower Corner Guards ----
    const gussetW = 0.024 * S;
    const gussetH = L.bagH * 0.76;
    const gussetD = L.bagD * 0.62;
    const gussetTiltZ = Math.atan2(0.05 * L.bagW, L.bagH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const midX = sx * (L.bagW * 0.474);
        const gussetRecess = makeMesh(
            `bag_gusset_panel_${tag}`,
            makeRecessedPanel(gussetW, gussetH, gussetD, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matGusset
        );
        gussetRecess.position.set(midX + sx * 0.004 * S, L.bagBotY + L.bagH * 0.47, 0);
        gussetRecess.rotation.z = sx * gussetTiltZ;
        animGroup.add(gussetRecess);

        const creaseStrip = makeMesh(
            `bag_gusset_crease_${tag}`,
            makeRoundedBox(0.018 * S, gussetH * 0.90, 0.022 * S, 0.005 * S, 2, 2.4),
            matBody
        );
        creaseStrip.position.set(midX + sx * 0.008 * S, L.bagBotY + L.bagH * 0.47, 0);
        creaseStrip.rotation.z = sx * gussetTiltZ;
        animGroup.add(creaseStrip);
    }

    const cornerGeo = makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const guard = makeMesh(`bag_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matMetal);
            guard.position.set(sx * (L.bagW * 0.46), L.bagBotY + 0.036 * S, sz * (L.bagD * 0.45));
            animGroup.add(guard);
        }
    }
    cornerGeo.dispose();

    // ---- 4. Front Boutique Emblem Medallion & Rear Authenticity Plaque ----
    const frontY = L.bagBotY + L.bagH * 0.48;
    const frontHalfD = L.bagD * (1 - 0.10 * 0.48) * 0.5;
    const emblemW = 0.28 * S;
    const emblemH = 0.24 * S;

    const emblemFrame = markNamedPart(makeMesh(
        'bag_front_emblem_frame',
        makeRecessedPanel(emblemW, emblemH, 0.034 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '+z' }),
        matMetal
    ));
    emblemFrame.position.set(0, frontY, frontHalfD + 0.008 * S);
    animGroup.add(emblemFrame);

    const emblemPlate = makeMesh(
        'bag_front_emblem_plate',
        makeRoundedBox(emblemW * 0.84, emblemH * 0.82, 0.014 * S, 0.004 * S, 2, 2.5),
        matPlinth
    );
    emblemPlate.position.set(0, frontY, frontHalfD + 0.014 * S);
    animGroup.add(emblemPlate);

    const matFrontDecal = makeCanvasDecal('mat_bag_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        // Minimal stylized bag monogram emblem
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 46, Math.PI, 0, false);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.roundRect(w * 0.34, h * 0.36, w * 0.32, h * 0.24, 14);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAISON', w * 0.5, h * 0.77, w - 72);
    }, {
        width: 512, height: 512,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('bag_front_emblem_decal', emblemPlate, matFrontDecal, [emblemW * 0.78, emblemH * 0.76], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const frontGlowPip = makeMesh(
        'bag_front_glow_pip',
        makeRoundedBox(0.082 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.5),
        matGlow,
        false
    );
    frontGlowPip.position.set(0, frontY - emblemH * 0.5 - 0.022 * S, frontHalfD + 0.014 * S);
    animGroup.add(frontGlowPip);

    // Back-3/4 visual detail: rear stitched reinforcement bar + authenticity barcode tag
    const backY = L.bagBotY + L.bagH * 0.30;
    const backHalfD = L.bagD * (1 - 0.10 * 0.30) * 0.5;
    const backStrip = makeMesh(
        'bag_back_reinforce_strip',
        makeRoundedBox(L.bagW * 0.76, 0.030 * S, 0.018 * S, 0.007 * S, 2, 2.5),
        matGusset
    );
    backStrip.position.set(0, L.bagBotY + L.bagH * 0.68, -(L.bagD * 0.466 + 0.004 * S));
    animGroup.add(backStrip);

    const backPlate = makeMesh(
        'bag_back_label_plate',
        makeRoundedBox(0.24 * S, 0.11 * S, 0.020 * S, 0.008 * S, 2, 2.5),
        matRibbon
    );
    backPlate.position.set(0, backY, -(backHalfD + 0.006 * S));
    animGroup.add(backPlate);

    const matBackDecal = makeCanvasDecal('mat_bag_back_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F1E6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A303C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#2A303C';
        const bars = [12, 6, 16, 8, 6, 14, 10, 6, 18, 8, 12, 6, 14, 8, 10, 14, 6, 12];
        let bx = 56;
        for (let i = 0; i < bars.length; i++) {
            if (i % 2 === 0) ctx2d.fillRect(bx, 38, bars[i], 106);
            bx += bars[i] + 10;
        }
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-BAG-09', w * 0.5, h - 42, w - 64);
    }, { width: 512, height: 224 });
    mountSurfaceDecal('bag_back_label_decal', backPlate, matBackDecal, [0.21 * S, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 5. Brass Grommets & Arched Carry Handles (Front +Z and Back -Z) ----
    const rGrommet = 0.024 * S;
    const rGrommetTube = 0.0085 * S;
    const grommetGeo = new THREE.TorusGeometry(rGrommet, rGrommetTube, 8, 16);
    const ferruleGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.026 * S, 10);
    const rHandle = 0.0155 * S;

    for (const sz of [1, -1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const cuffOuterZ = sz * (L.cuffD * 0.5);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const grommet = makeMesh(`bag_grommet_${zTag}_${xTag}`, grommetGeo, matMetal);
            grommet.position.set(sx * L.handleSpan, L.grommetY, cuffOuterZ + sz * 0.004 * S);
            animGroup.add(grommet);

            const ferrule = makeMesh(`bag_handle_ferrule_${zTag}_${xTag}`, ferruleGeo, matMetal);
            ferrule.position.set(sx * L.handleSpan, L.grommetY + 0.022 * S, cuffOuterZ + sz * 0.012 * S);
            animGroup.add(ferrule);
        }

        const handlePts = [
            [-L.handleSpan, L.grommetY - 0.006 * S, cuffOuterZ - sz * 0.012 * S],
            [-L.handleSpan, L.grommetY + 0.028 * S, cuffOuterZ + sz * 0.012 * S],
            [-L.handleSpan * 0.94, L.bagTopY + L.handleH * 0.56, cuffOuterZ + sz * 0.012 * S],
            [-L.handleSpan * 0.52, L.bagTopY + L.handleH * 0.96, cuffOuterZ + sz * 0.008 * S],
            [0, L.bagTopY + L.handleH, cuffOuterZ + sz * 0.006 * S],
            [L.handleSpan * 0.52, L.bagTopY + L.handleH * 0.96, cuffOuterZ + sz * 0.008 * S],
            [L.handleSpan * 0.94, L.bagTopY + L.handleH * 0.56, cuffOuterZ + sz * 0.012 * S],
            [L.handleSpan, L.grommetY + 0.028 * S, cuffOuterZ + sz * 0.012 * S],
            [L.handleSpan, L.grommetY - 0.006 * S, cuffOuterZ - sz * 0.012 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, rHandle, 22, 10, {
            profile: 'strap', aspect: 0.62, widthHint: [0, 0, 1]
        });
        const handleMesh = markNamedPart(makeMesh(`bag_handle_${zTag}`, handleGeo, matRibbon));
        animGroup.add(handleMesh);
    }
    grommetGeo.dispose();
    ferruleGeo.dispose();

    // ---- 6. Asymmetric Boutique Hang-Tag (Front-Right Grommet) ----
    const tagAnchorX = -L.handleSpan;
    const tagAnchorZ = L.cuffD * 0.5 + 0.012 * S;
    const cordPts = [
        [tagAnchorX, L.grommetY, tagAnchorZ - 0.012 * S],
        [tagAnchorX - 0.045 * S, L.grommetY - 0.055 * S, tagAnchorZ + 0.018 * S],
        [tagAnchorX - 0.072 * S, L.grommetY - 0.135 * S, tagAnchorZ + 0.024 * S]
    ];
    const hangCord = makeMesh('bag_hangtag_cord', makeTaperedTube(cordPts, 0.0055 * S, 10, 6), matMetal);
    animGroup.add(hangCord);

    const tagCardPts = [
        [-0.042 * S, -0.068 * S],
        [0.042 * S, -0.068 * S],
        [0.042 * S, 0.036 * S],
        [0.020 * S, 0.066 * S],
        [-0.020 * S, 0.066 * S],
        [-0.042 * S, 0.036 * S]
    ];
    const hangTagCard = markNamedPart(makeMesh(
        'bag_hangtag_card',
        makeBeveledExtrude(tagCardPts, 0.012 * S, 0.003 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matRibbon
    ));
    hangTagCard.position.set(tagAnchorX - 0.078 * S, L.grommetY - 0.185 * S, tagAnchorZ + 0.024 * S);
    hangTagCard.rotation.set(-0.08, -0.18, -0.22);
    animGroup.add(hangTagCard);

    const hangEyelet = makeMesh('bag_hangtag_eyelet', new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 12), matMetal);
    hangEyelet.position.set(tagAnchorX - 0.068 * S, L.grommetY - 0.138 * S, tagAnchorZ + 0.028 * S);
    hangEyelet.rotation.set(-0.08, -0.18, -0.22);
    animGroup.add(hangEyelet);

    // ---- 7. Optional Gift Bundle: Tissue Pleats, Peeking Gift Box & Orbital Promo Gem ----
    if (hasGiftBundle) {
        const tissueSpecs = [
            { x: -0.14 * S, z: -0.02 * S, w: 0.22 * S, h: 0.20 * S, rz: 0.24, ry: -0.18 },
            { x: 0.01 * S, z: -0.03 * S, w: 0.26 * S, h: 0.23 * S, rz: -0.06, ry: 0.10 },
            { x: 0.13 * S, z: 0.02 * S, w: 0.21 * S, h: 0.18 * S, rz: -0.26, ry: 0.22 }
        ];
        for (let i = 0; i < tissueSpecs.length; i++) {
            const ts = tissueSpecs[i];
            const fanPts = [
                [-ts.w * 0.26, 0],
                [ts.w * 0.26, 0],
                [ts.w * 0.54, ts.h * 0.72],
                [ts.w * 0.22, ts.h],
                [0, ts.h * 0.88],
                [-ts.w * 0.24, ts.h * 0.98],
                [-ts.w * 0.52, ts.h * 0.68]
            ];
            const tissueMesh = makeMesh(
                `bag_tissue_fan_${i + 1}`,
                makeBeveledExtrude(fanPts, 0.014 * S, 0.004 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 }),
                matTissue
            );
            tissueMesh.position.set(ts.x, L.bagTopY - 0.048 * S, ts.z);
            tissueMesh.rotation.set((rand() - 0.5) * 0.12, ts.ry, ts.rz);
            animGroup.add(tissueMesh);
        }

        const giftW = 0.20 * S;
        const giftH = 0.18 * S;
        const giftD = 0.16 * S;
        const giftBox = markNamedPart(makeMesh(
            'bag_peeking_gift_box',
            makeRoundedBox(giftW, giftH, giftD, 0.018 * S, 2, 2.5),
            matGift
        ));
        giftBox.position.set(0.11 * S, L.bagTopY + 0.038 * S, 0.015 * S);
        giftBox.rotation.set(0.08, -0.28, -0.22);
        animGroup.add(giftBox);

        const giftRibbonX = makeMesh(
            'bag_gift_ribbon_x',
            makeRoundedBox(giftW + 0.014 * S, giftH + 0.014 * S, 0.032 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        giftRibbonX.position.copy(giftBox.position);
        giftRibbonX.rotation.copy(giftBox.rotation);
        const giftRibbonZ = makeMesh(
            'bag_gift_ribbon_z',
            makeRoundedBox(0.032 * S, giftH + 0.014 * S, giftD + 0.014 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        giftRibbonZ.position.copy(giftBox.position);
        giftRibbonZ.rotation.copy(giftBox.rotation);
        animGroup.add(giftRibbonX, giftRibbonZ);

        // Orbiting Showcase Ring & Floating Promo Core Gem
        const orbitCenterY = L.bagBotY + L.bagH * 0.58;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, orbitCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = Math.max(L.bagW, L.bagD) * 0.74;
        const orbitGeo = new THREE.TorusGeometry(rOrbit, 0.014 * S, 8, 28);
        const orbitRing = makeMesh('bag_showcase_orbit_ring', orbitGeo, matMetal);
        orbitRing.rotation.set(Math.PI * 0.44, 0, 0.24);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.bagW * 0.48, L.bagTopY + 0.14 * S, 0.06 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
        }));
        const coreGem = makeMesh(
            'bag_promo_core_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
            matGlow,
            false
        );
        coreGem.userData.allowFloat = true;
        const coreHalo = makeMesh(
            'bag_promo_core_halo',
            new THREE.OctahedronGeometry(0.094 * S, 0),
            matAcrylic,
            false
        );
        coreHalo.userData.allowFloat = true;
        corePivot.add(coreGem, coreHalo);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.bagTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_shopping_bag_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
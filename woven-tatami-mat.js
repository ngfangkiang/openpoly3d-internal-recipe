// Asset: woven_tatami_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese woven igusa tatami mat with brocade heri borders, corner wraps, and optional zabuton tea vignette.

export const meta = {
    id: 'woven_tatami_mat',
    name: 'Woven Tatami Mat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_mat', 'seating_surface', 'surface_placement'],
    sceneTags: ['tatami', 'mat', 'japanese', 'interior', 'woven', 'furniture', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'igusa_indigo', options: ['igusa_indigo', 'aged_gold_crimson', 'kyoto_moss_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        matFormat: { type: 'select', group: 'proportion', default: 'edo_full', options: ['half_ryukyu', 'edo_full', 'kyoma_grand'] },
        hasZabutonSet: { type: 'boolean', group: 'structure', default: true },
        hasCornerGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Edo Igusa',
            values: { colorway: 'igusa_indigo', accentColor: '', matFormat: 'edo_full', hasZabutonSet: true, hasCornerGuards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ryukyu Half-Mat',
            values: { colorway: 'kyoto_moss_ebony', accentColor: '', matFormat: 'half_ryukyu', hasZabutonSet: false, hasCornerGuards: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Kyoma Tea Room',
            values: { colorway: 'aged_gold_crimson', accentColor: '', matFormat: 'kyoma_grand', hasZabutonSet: true, hasCornerGuards: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Incense Lounge',
            values: { colorway: 'igusa_indigo', accentColor: '#FF9E2C', matFormat: 'edo_full', hasZabutonSet: true, hasCornerGuards: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Ceremonial Kyoma',
            values: { colorway: 'aged_gold_crimson', accentColor: '#D4A24C', matFormat: 'kyoma_grand', hasZabutonSet: false, hasCornerGuards: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['chabudai_low_table', 'shoji_sliding_screen', 'andon_paper_lantern', 'ceramic_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['igusa_indigo', 'aged_gold_crimson', 'kyoto_moss_ebony'], 'igusa_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const matFormat = pick(options.matFormat, ['half_ryukyu', 'edo_full', 'kyoma_grand'], 'edo_full');
    const hasZabutonSet = options.hasZabutonSet !== undefined ? Boolean(options.hasZabutonSet) : true;
    const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, matFormat, hasZabutonSet, hasCornerGuards, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        igusa_indigo: {
            igusa: '#B8B874', igusaEdge: '#A2A362', core: '#947B52', heri: '#243456',
            heriMotif: '#C9A86A', zabuton: '#355070', piping: '#D4A24C',
            wood: '#8B5E3C', lacquer: '#3D1E1A', ceramic: '#EAE2D0', matcha: '#5D8C42',
            brass: '#D4A24C', ember: '#FF9E2C'
        },
        aged_gold_crimson: {
            igusa: '#CEB472', igusaEdge: '#B89D5C', core: '#8A6F46', heri: '#7B242E',
            heriMotif: '#E2BE70', zabuton: '#9C2D38', piping: '#E2C285',
            wood: '#7A4F2B', lacquer: '#2A1815', ceramic: '#F2E8D5', matcha: '#6B994E',
            brass: '#D9AA52', ember: '#FF8A3D'
        },
        kyoto_moss_ebony: {
            igusa: '#98A86C', igusaEdge: '#829359', core: '#7C6B49', heri: '#2B3036',
            heriMotif: '#9EB384', zabuton: '#3F5E4D', piping: '#C2B280',
            wood: '#6E4726', lacquer: '#222428', ceramic: '#DDE3DC', matcha: '#4F7D3E',
            brass: '#C69C4E', ember: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.igusa_indigo;
    const emberHex = resolveHex(accentColor, pal.ember);

    const FORMATS = {
        half_ryukyu: { w: 0.92, d: 0.92 },
        edo_full: { w: 1.76, d: 0.88 },
        kyoma_grand: { w: 1.91, d: 0.96 }
    };
    const fmt = FORMATS[matFormat] || FORMATS.edo_full;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        S,
        matW: fmt.w * S,
        matD: fmt.d * S,
        battenH: 0.008 * S,
        linerH: 0.010 * S,
        coreH: 0.040 * S,
        topDeckH: 0.016 * S,
        matH: 0.064 * S,
        heriW: 0.056 * S,
        heriH: 0.060 * S,
        edgeCapW: 0.028 * S,
        zabW: (matFormat === 'half_ryukyu' ? 0.42 : 0.50) * S,
        zabD: (matFormat === 'half_ryukyu' ? 0.42 : 0.50) * S,
        zabH: 0.092 * S,
        zabX: (matFormat === 'half_ryukyu' ? 0.14 : 0.34) * S,
        zabZ: (matFormat === 'half_ryukyu' ? -0.06 : 0.02) * S,
        zabTopY: (0.064 + 0.092 - 0.006) * S,
        trayW: (matFormat === 'half_ryukyu' ? 0.24 : 0.34) * S,
        trayD: (matFormat === 'half_ryukyu' ? 0.22 : 0.26) * S,
        trayH: 0.032 * S,
        trayX: (matFormat === 'half_ryukyu' ? -0.22 : -0.44) * S,
        trayZ: (matFormat === 'half_ryukyu' ? 0.14 : -0.04) * S,
        rCup: 0.036 * S,
        cupH: 0.072 * S,
        rDish: 0.044 * S,
        rEmber: 0.014 * S,
        rCord: 0.0065 * S
    });

    const matIgusa = makeMat('mat_tatami_igusa', 'primary_surface', {
        color: pal.igusa, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matIgusaEdge = makeMat('mat_tatami_igusa_edge', 'primary_surface', {
        color: pal.igusaEdge, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket'
    });
    const matCore = makeMat('mat_tatami_core', 'secondary_trim', {
        color: pal.core, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matHeri = makeMat('mat_tatami_heri', 'cloth_accent', {
        color: pal.heri, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matZabuton = makeMat('mat_tatami_zabuton', 'cloth_accent', {
        color: pal.zabuton, roughness: 0.80, metalness: 0.03,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_tatami_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.68, metalness: 0.06,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_tatami_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matLacquer = makeMat('mat_tatami_lacquer', 'wood_natural', {
        color: pal.lacquer, roughness: 0.30, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matCeramic = makeMat('mat_tatami_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matMatcha = makeMat('mat_tatami_matcha', 'organic_skin', {
        color: pal.matcha, roughness: 0.14, metalness: 0.04
    });
    const matBrass = makeMat('mat_tatami_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_tatami_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalWeaveMat = makeCanvasDecal('decal_tatami_weave', (ctx, w, h) => {
        ctx.fillStyle = pal.igusa;
        ctx.fillRect(0, 0, w, h);
        const rows = 44;
        const rowH = h / rows;
        for (let r = 0; r < rows; r++) {
            const shade = (r % 2 === 0 ? 10 : -8) + Math.round((Math.sin(r * 1.7) * 6));
            ctx.fillStyle = shade >= 0 ? `rgba(255,250,220,${shade / 255})` : `rgba(45,40,18,${-shade / 255})`;
            ctx.fillRect(0, r * rowH, w, rowH * 0.85);
            ctx.fillStyle = 'rgba(65,58,28,0.16)';
            ctx.fillRect(0, (r + 0.85) * rowH, w, rowH * 0.15);
        }
        const cols = 32;
        const colW = w / cols;
        ctx.fillStyle = 'rgba(255,248,215,0.11)';
        for (let c = 0; c < cols; c++) {
            ctx.fillRect(c * colW, 0, 2, h);
        }
        ctx.strokeStyle = 'rgba(55,48,24,0.20)';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.02, transparent: false, polygonOffset: true });

    const decalHeriMat = makeCanvasDecal('decal_tatami_heri', (ctx, w, h) => {
        ctx.fillStyle = pal.heri;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.heriMotif;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 12); ctx.lineTo(w, 12);
        ctx.moveTo(0, h - 12); ctx.lineTo(w, h - 12);
        ctx.stroke();
        const step = 32;
        for (let x = step * 0.5; x < w; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 22);
            ctx.lineTo(x + 12, h * 0.5);
            ctx.lineTo(x, h - 22);
            ctx.lineTo(x - 12, h * 0.5);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = pal.heriMotif;
            ctx.beginPath();
            ctx.arc(x, h * 0.5, 3.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.76, metalness: 0.06, transparent: false, polygonOffset: true });

    const decalSealMat = makeCanvasDecal('decal_tatami_seal', (ctx, w, h) => {
        ctx.fillStyle = '#F2E7D1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9E2A2B';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 24); ctx.lineTo(w * 0.5, h - 24);
        ctx.moveTo(28, h * 0.38); ctx.lineTo(w - 28, h * 0.38);
        ctx.moveTo(34, h * 0.66); ctx.lineTo(w - 34, h * 0.66);
        ctx.stroke();
    }, { width: 128, height: 128, roughness: 0.72, metalness: 0.02, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.igusa_indigo;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_tatami_igusa) matByName.mat_tatami_igusa.color.set(p.igusa);
        if (matByName.mat_tatami_igusa_edge) matByName.mat_tatami_igusa_edge.color.set(p.igusaEdge);
        if (matByName.mat_tatami_core) matByName.mat_tatami_core.color.set(p.core);
        if (matByName.mat_tatami_heri) matByName.mat_tatami_heri.color.set(p.heri);
        if (matByName.mat_tatami_zabuton) matByName.mat_tatami_zabuton.color.set(p.zabuton);
        if (matByName.mat_tatami_piping) matByName.mat_tatami_piping.color.set(p.piping);
        if (matByName.mat_tatami_wood) matByName.mat_tatami_wood.color.set(p.wood);
        if (matByName.mat_tatami_lacquer) matByName.mat_tatami_lacquer.color.set(p.lacquer);
        if (matByName.mat_tatami_brass) matByName.mat_tatami_brass.color.set(p.brass);
        if (matByName.mat_tatami_ember) {
            matByName.mat_tatami_ember.color.set(eHex);
            setDayEmissive(matByName.mat_tatami_ember, eHex, 0.22);
            setNightEmissive(matByName.mat_tatami_ember, eHex, 1.45);
        }
    });

    // 1. Underside Cedar Anti-Slip Battens & Moisture Liner (y = 0 .. 0.018*S)
    const battenCount = 4;
    const battenGeo = makeRoundedBox(0.055 * S, L.battenH, L.matD - 0.14 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < battenCount; i++) {
        const t = battenCount > 1 ? i / (battenCount - 1) - 0.5 : 0;
        const bx = t * (L.matW - 0.24 * S);
        const batten = markNamedPart(makeMesh(`tatami_batten_${i + 1}`, battenGeo, matWood));
        batten.position.set(bx, L.battenH * 0.5, 0);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    const liner = markNamedPart(makeMesh(
        'tatami_underside_liner',
        makeRoundedBox(L.matW - 0.08 * S, L.linerH, L.matD - 0.08 * S, 0.004 * S, 1, 2.6),
        matCore
    ));
    liner.position.set(0, L.battenH + L.linerH * 0.5, 0);
    animGroup.add(liner);

    // 2. Compressed Straw Core & Woven Igusa Rush Top Deck
    const innerDeckW = L.matW - L.edgeCapW * 1.4;
    const innerDeckD = L.matD - L.heriW * 1.85;
    const coreSlab = markNamedPart(makeMesh(
        'tatami_core_slab',
        makeRoundedBox(innerDeckW, L.coreH, L.matD - L.heriW * 1.2, 0.010 * S, 2, smooth),
        matCore
    ));
    coreSlab.position.set(0, L.battenH + L.linerH * 0.6 + L.coreH * 0.5, 0);
    animGroup.add(coreSlab);

    const igusaTop = markNamedPart(makeMesh(
        'tatami_igusa_top',
        bakeConvexEdgeHighlight(makeRoundedBox(innerDeckW - 0.012 * S, L.topDeckH, innerDeckD, 0.008 * S, 2, smooth)),
        matIgusa
    ));
    igusaTop.position.set(0, L.matH - L.topDeckH * 0.5, 0);
    animGroup.add(igusaTop);

    mountSurfaceDecal('tatami_weave_decal', igusaTop, decalWeaveMat, [innerDeckW - 0.036 * S, innerDeckD - 0.024 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Long-Edge Brocade Heri Borders (+Z front & -Z back) with Geometric Textile Decals
    const heriCenterY = L.matH + 0.006 * S - L.heriH * 0.5;
    const heriGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW, L.heriH, L.heriW, 0.010 * S, 2, smooth));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const heri = markNamedPart(makeMesh(`tatami_heri_${tag}`, heriGeo, matHeri));
        heri.position.set(0, heriCenterY, sz * (L.matD * 0.5 - L.heriW * 0.5));
        animGroup.add(heri);
        mountSurfaceDecal(`tatami_heri_decal_${tag}`, heri, decalHeriMat, [L.matW - 0.08 * S, L.heriW * 0.72], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    heriGeo.dispose();

    // 4. Short-Edge Folded Rush End-Caps (-X & +X) & Braided Hemp Edge Cords
    const endCapH = L.matH - L.battenH - 0.004 * S;
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.edgeCapW, endCapH, innerDeckD - 0.008 * S, 0.008 * S, 2, smooth));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const endCap = markNamedPart(makeMesh(`tatami_edge_${tag}`, endCapGeo, matIgusaEdge));
        endCap.position.set(sx * (L.matW * 0.5 - L.edgeCapW * 0.5), L.battenH + 0.002 * S + endCapH * 0.5, 0);
        animGroup.add(endCap);

        const cordX = sx * (L.matW * 0.5 - L.edgeCapW * 0.92);
        const cordPts = [
            [cordX, L.matH + 0.003 * S, -innerDeckD * 0.46],
            [cordX, L.matH + 0.005 * S, 0],
            [cordX, L.matH + 0.003 * S, innerDeckD * 0.46]
        ];
        const cordMesh = makeMesh(`tatami_end_cord_${tag}`, makeTaperedTube(cordPts, L.rCord, 12, 8), matCore);
        animGroup.add(cordMesh);
    }
    endCapGeo.dispose();

    // 5. Stitched Heri-Seam Binding Tabs (Front & Back for 360-degree Craft Detail)
    const stitchGeo = makeRoundedBox(0.068 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    const stitchOffsets = [-0.32, 0.0, 0.32];
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const stitchZ = sz * (L.matD * 0.5 - L.heriW - 0.006 * S);
        for (const [idx, frac] of stitchOffsets.entries()) {
            const stitch = makeMesh(`tatami_seam_stitch_${tag}_${idx + 1}`, stitchGeo, matPiping);
            stitch.position.set(frac * (L.matW - 0.24 * S), L.matH + 0.003 * S, stitchZ);
            animGroup.add(stitch);
        }
    }
    stitchGeo.dispose();

    // 6. Woven Artisan Maker's Label on Rear-Right Heri Border (Back 3/4 Polish)
    const labelMesh = markNamedPart(makeMesh(
        'tatami_craft_label',
        makeRoundedBox(0.056 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.6),
        matCeramic
    ));
    labelMesh.position.set(-L.matW * 0.34, L.matH + 0.010 * S, -L.matD * 0.5 + L.heriW * 0.5);
    animGroup.add(labelMesh);
    mountSurfaceDecal('tatami_craft_label_decal', labelMesh, decalSealMat, [0.044 * S, 0.028 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Structure Knob: Folded Brocade Corner Guards & Brass Upholstery Tacks
    if (hasCornerGuards) {
        const wrapW = 0.092 * S;
        const wrapD = L.heriW + 0.014 * S;
        const wrapH = L.heriH + 0.010 * S;
        const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(wrapW, wrapH, wrapD, 0.010 * S, 2, smooth));
        const tackGeo = makeLatheProfile([
            [0, 0], [0.004 * S, 0], [0.004 * S, 0.006 * S],
            [0.011 * S, 0.007 * S], [0.010 * S, 0.012 * S], [0.005 * S, 0.015 * S], [0, 0.016 * S]
        ], 10);
        for (const sx of [1, -1]) {
            for (const sz of [1, -1]) {
                const cTag = `${sx > 0 ? 'l' : 'r'}${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.matW * 0.5 - wrapW * 0.5 + 0.006 * S);
                const cz = sz * (L.matD * 0.5 - wrapD * 0.5 + 0.006 * S);
                const wrap = markNamedPart(makeMesh(`tatami_corner_wrap_${cTag}`, wrapGeo, matHeri));
                wrap.position.set(cx, heriCenterY + 0.003 * S, cz);
                const tack = makeMesh(`tatami_corner_tack_${cTag}`, tackGeo, matBrass);
                tack.position.set(cx - sx * 0.014 * S, heriCenterY + wrapH * 0.5 - 0.001 * S, cz);
                animGroup.add(wrap, tack);
            }
        }
        wrapGeo.dispose();
        tackGeo.dispose();
    }

    // 8. Structure Knob: Plump Silk Zabuton Floor Cushion & Lacquered Tea/Incense Vignette
    if (hasZabutonSet) {
        const zabGroup = new THREE.Group();
        zabGroup.name = 'zabuton_cushion_group';
        zabGroup.position.set(L.zabX, L.matH - 0.006 * S, L.zabZ);
        zabGroup.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(zabGroup);

        const zabBody = markNamedPart(makeMesh(
            'zabuton_cushion_body',
            makeRoundedBox(L.zabW, L.zabH, L.zabD, 0.042 * S, 3, 2.2),
            matZabuton
        ));
        zabBody.position.set(0, L.zabH * 0.5, 0);
        zabGroup.add(zabBody);

        const pHw = L.zabW * 0.495;
        const pHd = L.zabD * 0.495;
        const pY = L.zabH * 0.52;
        const pipingPts = [
            [-pHw, pY, -pHd], [0, pY, -pHd - 0.006 * S], [pHw, pY, -pHd],
            [pHw + 0.006 * S, pY, 0], [pHw, pY, pHd], [0, pY, pHd + 0.006 * S],
            [-pHw, pY, pHd], [-pHw - 0.006 * S, pY, 0]
        ];
        const pipingMesh = makeMesh('zabuton_piping_loop', makeTaperedTube(pipingPts, 0.008 * S, 28, 8, { closed: true }), matPiping);
        zabGroup.add(pipingMesh);

        const tuftGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.002 * S], [0.020 * S, 0.010 * S],
            [0.012 * S, 0.014 * S], [0, 0.015 * S]
        ], 12);
        const tuft = makeMesh('zabuton_center_tuft', tuftGeo, matPiping);
        tuft.position.set(0, L.zabH - 0.008 * S, 0);
        zabGroup.add(tuft);
        tuftGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.011 * S, 0.024 * S],
            [0.006 * S, 0.032 * S], [0.009 * S, 0.038 * S], [0, 0.044 * S]
        ], 10);
        for (const sx of [1, -1]) {
            for (const sz of [1, -1]) {
                const tTag = `${sx > 0 ? 'l' : 'r'}${sz > 0 ? 'f' : 'b'}`;
                const tassel = makeMesh(`zabuton_tassel_${tTag}`, tasselGeo, matPiping);
                tassel.position.set(sx * (L.zabW * 0.49), L.zabH * 0.38, sz * (L.zabD * 0.49));
                tassel.rotation.set(sz * 0.48, 0, -sx * 0.48);
                zabGroup.add(tassel);
            }
        }
        tasselGeo.dispose();

        // Lacquered Cedar Tea Tray, Yunomi Teacup & Incense/Tea-Light Dish
        const trayGroup = new THREE.Group();
        trayGroup.name = 'tea_tray_vignette';
        trayGroup.position.set(L.trayX, L.matH - 0.004 * S, L.trayZ);
        trayGroup.rotation.y = (rand() - 0.5) * 0.08 + 0.06;
        animGroup.add(trayGroup);

        const trayBase = markNamedPart(makeMesh(
            'tea_tray_base',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.56, 0.005 * S, { upAxis: '+y' }),
            matLacquer
        ));
        trayBase.position.set(0, L.trayH * 0.5, 0);
        trayGroup.add(trayBase);

        const trayFloorY = L.trayH * 0.42;
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.72, 0.009 * S],
            [L.rCup * 0.96, L.cupH * 0.35], [L.rCup, L.cupH * 0.85],
            [L.rCup * 0.95, L.cupH], [L.rCup * 0.82, L.cupH],
            [L.rCup * 0.78, L.cupH * 0.24], [0, L.cupH * 0.20]
        ], 16);
        const cupMesh = markNamedPart(makeMesh('tea_cup_body', cupGeo, matCeramic));
        cupMesh.position.set(-L.trayW * 0.20, trayFloorY - 0.002 * S, 0.01 * S);
        trayGroup.add(cupMesh);
        cupGeo.dispose();

        const liquidGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.82, 0], [L.rCup * 0.82, 0.006 * S], [0, 0.007 * S]
        ], 14);
        const liquidMesh = makeMesh('tea_cup_matcha', liquidGeo, matMatcha);
        liquidMesh.position.set(-L.trayW * 0.20, trayFloorY + L.cupH * 0.76, 0.01 * S);
        trayGroup.add(liquidMesh);
        liquidGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.76, 0], [L.rDish, 0.012 * S],
            [L.rDish * 0.94, 0.022 * S], [L.rDish * 0.76, 0.016 * S], [0, 0.012 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('incense_dish_base', dishGeo, matBrass));
        dishMesh.position.set(L.trayW * 0.20, trayFloorY - 0.002 * S, -0.015 * S);
        trayGroup.add(dishMesh);
        dishGeo.dispose();

        const emberMesh = makeMesh('incense_ember_core', new THREE.SphereGeometry(L.rEmber, 10, 8), matEmber, false);
        emberMesh.position.set(L.trayW * 0.20, trayFloorY + 0.019 * S, -0.015 * S);
        emberMesh.scale.set(1.0, 0.72, 1.0);
        trayGroup.add(emberMesh);
    }

    addSocket('seat_point', animGroup, [hasZabutonSet ? L.zabX : 0, hasZabutonSet ? L.zabTopY : L.matH, hasZabutonSet ? L.zabZ : 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.matH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_tatami_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
// Asset: museum_gift_shop_shelf | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded museum gift shop display shelving with recessed cabinet doors, prismatic catalog drawer, and curated souvenirs.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'museum_gift_shop_shelf',
    name: 'Museum Gift Shop Shelf',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_shelf', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'gift_shop', 'shelf', 'display_case', 'gallery', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'curator_mahogany', options: ['curator_mahogany', 'gallery_oak', 'marble_slate'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.20, max: 1.80, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCrownHeader: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Curator Mahogany Display', values: { colorway: 'curator_mahogany', widthSpan: 1.48, shelfTiers: 3, hasCrownHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Oak', values: { colorway: 'gallery_oak', widthSpan: 1.20, shelfTiers: 2, hasCrownHeader: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Exhibition', values: { colorway: 'curator_mahogany', widthSpan: 1.80, shelfTiers: 4, hasCrownHeader: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery Glow', values: { colorway: 'marble_slate', widthSpan: 1.50, shelfTiers: 3, hasCrownHeader: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low-Tier Boutique', values: { colorway: 'gallery_oak', widthSpan: 1.65, shelfTiers: 2, hasCrownHeader: true, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_ticket_kiosk', 'museum_velvet_stanchion', 'museum_artifact_vitrine', 'museum_audio_guide_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['curator_mahogany', 'gallery_oak', 'marble_slate'], 'curator_mahogany');
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.48);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCrownHeader = options.hasCrownHeader !== undefined ? Boolean(options.hasCrownHeader) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasCrownHeader, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = roleProfile.smoothness || 2.45;

    const PALETTES = {
        curator_mahogany: {
            wood: '#6E3B28', woodDark: '#4B2619', velvet: '#27493E', marble: '#EFE5D4',
            brass: '#D4A24C', glass: '#B8E3F8', glow: '#FFB85C',
            bookA: '#B83A44', bookB: '#2E629E', bookC: '#C89238', ceramic: '#D9CFC0'
        },
        gallery_oak: {
            wood: '#B68652', woodDark: '#875D34', velvet: '#2C4366', marble: '#F4EFE4',
            brass: '#CCA45E', glass: '#C4E8FA', glow: '#FFE094',
            bookA: '#C6523C', bookB: '#3A7A68', bookC: '#495A82', ceramic: '#E8DFD1'
        },
        marble_slate: {
            wood: '#444C59', woodDark: '#2B313B', velvet: '#6B2B39', marble: '#E6EAF0',
            brass: '#DCA952', glass: '#B4DEF5', glow: '#8CE6FF',
            bookA: '#D4A24C', bookB: '#3D6B8E', bookC: '#9B4255', ceramic: '#DCE2E8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.curator_mahogany;

    const tierGapVal = 0.33 * S;
    const plinthHVal = 0.10 * S;
    const lowerCabHVal = 0.62 * S;
    const counterHVal = 0.044 * S;
    const upperBayHVal = (shelfTiers * tierGapVal) + 0.14 * S;
    const crownHVal = hasCrownHeader ? 0.21 * S : 0.052 * S;
    const counterTopYVal = plinthHVal + lowerCabHVal + counterHVal;
    const upperTopYVal = counterTopYVal + upperBayHVal;

    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.50 * S,
        upperD: 0.36 * S,
        plinthH: plinthHVal,
        lowerCabH: lowerCabHVal,
        counterH: counterHVal,
        counterTopY: counterTopYVal,
        sideW: 0.068 * S,
        backThick: 0.036 * S,
        tierGap: tierGapVal,
        upperBayH: upperBayHVal,
        upperTopY: upperTopYVal,
        crownH: crownHVal,
        totalH: upperTopYVal + crownHVal,
        drawerH: 0.145 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.26 * S,
        doorAreaH: 0.43 * S,
        shelfThick: 0.028 * S,
        shelfTiers,
        hasCrownHeader
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03 });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.03 });
    const matVelvet = makeMat('mat_shelf_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matMarble = makeMat('mat_shelf_marble', 'stone_mineral', { color: pal.marble, roughness: 0.40, metalness: 0.04 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });
    const matBookA = makeMat('mat_merch_book_a', 'primary_surface', { color: pal.bookA, roughness: 0.64, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_merch_book_b', 'primary_surface', { color: pal.bookB, roughness: 0.64, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_merch_book_c', 'secondary_trim', { color: pal.bookC, roughness: 0.58, metalness: 0.05 });
    const matCeramic = makeMat('mat_merch_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.04 });

    const matSignDecal = makeCanvasDecal('mat_museum_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D2926';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E4BA66';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM SHOP', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#D9B166';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('CURATED EDITIONS  •  ART & RELICS', w * 0.5, h * 0.77, w - 64);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.15, transparent: false });

    const matArtPrintDecal = makeCanvasDecal('mat_art_print_decal', (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#243F68');
        g.addColorStop(0.55, '#D48A5A');
        g.addColorStop(1, '#304D42');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F7DF9A';
        ctx.beginPath();
        ctx.arc(w * 0.66, h * 0.34, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E2D36';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(w * 0.35, h * 0.52);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.lineTo(w, h * 0.48);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EFE3C8';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.curator_mahogany;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_velvet) matByName.mat_shelf_velvet.color.set(p.velvet);
        if (matByName.mat_shelf_marble) matByName.mat_shelf_marble.color.set(p.marble);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_merch_book_a) matByName.mat_merch_book_a.color.set(p.bookA);
        if (matByName.mat_merch_book_b) matByName.mat_merch_book_b.color.set(p.bookB);
        if (matByName.mat_merch_book_c) matByName.mat_merch_book_c.color.set(p.bookC);
        if (matByName.mat_merch_ceramic) matByName.mat_merch_ceramic.color.set(p.ceramic);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.55);
        }
    });

    const baseGroup = makeGroup('shelf_base_assembly');
    const upperGroup = makeGroup('shelf_upper_assembly');
    const merchGroup = makeGroup('shelf_merchandise');
    animGroup.add(baseGroup, upperGroup, merchGroup);

    // 1. Stepped Museum Plinth (grounded flush on y = 0, inset tiers avoid Z-fighting)
    const plinthKick = markNamedPart(makeMesh('shelf_plinth_kick', makeRoundedBox(L.shelfW - 0.04 * S, L.plinthH * 0.65, L.shelfD - 0.04 * S, 0.010 * S, 2, smoothVal), matWoodDark));
    plinthKick.position.set(0, L.plinthH * 0.325, 0);
    const plinthLip = makeMesh('shelf_plinth_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.016 * S, L.plinthH * 0.42, L.shelfD + 0.016 * S, 0.010 * S, 2, smoothVal)), matWood);
    plinthLip.position.set(0, L.plinthH * 0.79, 0);
    baseGroup.add(plinthKick, plinthLip);

    for (const sx of [-1, 1]) {
        const brassKickTrim = makeMesh(`plinth_corner_brass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.plinthH * 0.58, 0.036 * S, 0.006 * S, 1, 2.5), matBrass);
        brassKickTrim.position.set(sx * (L.shelfW * 0.5 - 0.022 * S), L.plinthH * 0.30, L.shelfD * 0.5 - 0.022 * S);
        baseGroup.add(brassKickTrim);
    }

    // 2. Lower Storage Cabinet Carcass with True Recessed Front Cavity + Side/Rear Wainscoting
    const lowerFrontZ = L.shelfD * 0.5;
    const lowerBackZ = -L.shelfD * 0.5;
    const lowerMidY = L.plinthH + L.lowerCabH * 0.5;
    const cabInnerW = L.shelfW - L.sideW * 2;

    const lowerCavity = markNamedPart(makeMesh(
        'lower_cabinet_cavity',
        makeRecessedPanel(L.shelfW - 0.02 * S, L.doorAreaH + 0.03 * S, L.shelfD - 0.02 * S, L.sideW, L.shelfD * 0.74, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCavity.position.set(0, L.plinthH + (L.doorAreaH + 0.03 * S) * 0.5, -0.005 * S);
    baseGroup.add(lowerCavity);

    const drawerBayHousing = makeMesh(
        'lower_drawer_housing',
        makeRecessedPanel(L.shelfW - 0.02 * S, L.drawerH + 0.025 * S, L.shelfD - 0.02 * S, L.sideW, L.shelfD * 0.76, 0.006 * S, { upAxis: '+z' }),
        matWood
    );
    drawerBayHousing.position.set(0, L.plinthH + L.doorAreaH + 0.03 * S + (L.drawerH + 0.025 * S) * 0.5, -0.005 * S);
    baseGroup.add(drawerBayHousing);

    // Interior reserve stock box visible when doors open
    const stockBox = makeMesh('cabinet_reserve_stock_box', makeRoundedBox(cabInnerW * 0.38, 0.22 * S, L.shelfD * 0.50, 0.012 * S, 2, 2.4), matBookC);
    stockBox.position.set(-cabInnerW * 0.16, L.plinthH + 0.04 * S + 0.11 * S, -0.04 * S);
    const stockBox2 = makeMesh('cabinet_reserve_folio', makeRoundedBox(cabInnerW * 0.30, 0.16 * S, L.shelfD * 0.44, 0.010 * S, 2, 2.4), matBookB);
    stockBox2.position.set(cabInnerW * 0.18, L.plinthH + 0.04 * S + 0.08 * S, -0.05 * S);
    baseGroup.add(stockBox, stockBox2);

    // Side & rear recessed wainscoting panels on lower cabinet (Back-3/4 detail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(
            `lower_side_wainscot_${tag}`,
            makeRecessedPanel(0.026 * S, L.lowerCabH - 0.06 * S, L.shelfD - 0.08 * S, 0.035 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideWainscot.position.set(sgn * (L.shelfW * 0.5 - 0.006 * S), lowerMidY, 0);
        baseGroup.add(sideWainscot);
    }

    const rearLowerPanel = markNamedPart(makeMesh(
        'lower_rear_service_panel',
        makeRecessedPanel(L.shelfW - 0.10 * S, L.lowerCabH - 0.08 * S, 0.026 * S, 0.045 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearLowerPanel.position.set(0, lowerMidY, lowerBackZ + 0.004 * S);
    const rearCableGrommet = makeMesh('rear_cable_grommet', makeRoundedBox(0.11 * S, 0.048 * S, 0.020 * S, 0.010 * S, 1, 2.5), matBrass);
    rearCableGrommet.position.set(0, L.plinthH + 0.12 * S, lowerBackZ - 0.006 * S);
    baseGroup.add(rearLowerPanel, rearCableGrommet);

    // 3. Articulated Double Cabinet Doors (hinged outward toward +Z, zeroed pivots)
    const doorW = cabInnerW * 0.5 - 0.006 * S;
    const doorH = L.doorAreaH - 0.012 * S;
    const doorThick = 0.026 * S;
    const doorY = L.plinthH + 0.018 * S + doorH * 0.5;
    const doorMaxRad = 1.15;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (cabInnerW * 0.5 - 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, baseGroup, [hingeX, doorY, lowerFrontZ - 0.008 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * openAmount * doorMaxRad, 0]
        });
        const doorPanel = makeMesh(
            `cabinet_door_${tag}`,
            makeRecessedPanel(doorW, doorH, doorThick, 0.042 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        );
        doorPanel.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.5);
        const doorInlay = makeMesh(
            `cabinet_door_inlay_${tag}`,
            makeRoundedBox(doorW - 0.092 * S, doorH - 0.092 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matVelvet
        );
        doorInlay.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.62);
        const pullGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.007 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0.014 * S, 0.028 * S], [0, 0.030 * S]], 10);
        const doorKnob = makeMesh(`cabinet_door_knob_${tag}`, pullGeo, matBrass);
        doorKnob.rotation.x = Math.PI * 0.5;
        doorKnob.position.set(-sgn * (doorW - 0.045 * S), 0.02 * S, doorThick + 0.002 * S);
        pullGeo.dispose();
        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const hingeBarrel = makeMesh(`door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.014 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
            hingeBarrel.position.set(-sgn * 0.004 * S, hy, doorThick * 0.5);
            doorOff.add(hingeBarrel);
        }
        doorOff.add(doorPanel, doorInlay, doorKnob);
    }

    // 4. Articulated Pull-Out Print & Postcard Drawer (prismatic_slide)
    const drawerW = cabInnerW - 0.016 * S;
    const drawerY = L.plinthH + L.doorAreaH + 0.032 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', baseGroup, [0, drawerY, lowerFrontZ - 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'catalog_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH - 0.012 * S, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('catalog_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.012 * S, L.drawerH, 0.024 * S, 0.007 * S, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerLabelPlate = makeMesh('catalog_drawer_label', makeRoundedBox(0.11 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    drawerLabelPlate.position.set(0, 0.005 * S, 0.022 * S);
    for (const sx of [-1, 1]) {
        const pull = makeMesh(`catalog_drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
        pull.position.set(sx * drawerW * 0.30, 0, 0.026 * S);
        drawerOff.add(pull);
    }
    const postcardStack = makeMesh('drawer_postcard_stack', makeRoundedBox(drawerW * 0.42, 0.028 * S, L.drawerD * 0.55, 0.004 * S, 1, 2.4), matCeramic);
    postcardStack.position.set(-drawerW * 0.16, -L.drawerH * 0.22, -L.drawerD * 0.45);
    drawerOff.add(drawerBox, drawerFront, drawerLabelPlate, postcardStack);

    // 5. Bullnose Marble Counter Ledge
    const counterMesh = markNamedPart(makeMesh(
        'shelf_marble_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.042 * S, L.counterH, L.shelfD + 0.042 * S, 0.014 * S, 2, smoothVal)),
        matMarble
    ));
    counterMesh.position.set(0, L.counterTopY - L.counterH * 0.5, 0.010 * S);
    baseGroup.add(counterMesh);

    // 6. Upper Display Shelving Frame (Recessed Velvet Backboard, Fluted Pilasters, Rear Paneling)
    const upperCenterZ = lowerBackZ + L.upperD * 0.5 + 0.01 * S;
    const upperBackZ = upperCenterZ - L.upperD * 0.5;
    const upperFrontZ = upperCenterZ + L.upperD * 0.5;
    const upperMidY = L.counterTopY + L.upperBayH * 0.5;
    const upperInnerW = L.shelfW - L.sideW * 2;

    const backBoard = markNamedPart(makeMesh(
        'upper_backboard',
        makeRoundedBox(L.shelfW - 0.02 * S, L.upperBayH, L.backThick, 0.008 * S, 1, 2.5),
        matWood
    ));
    backBoard.position.set(0, upperMidY, upperBackZ + L.backThick * 0.5);
    const velvetBacking = makeMesh(
        'upper_velvet_backing',
        makeRoundedBox(upperInnerW + 0.01 * S, L.upperBayH - 0.04 * S, 0.012 * S, 0.004 * S, 1, 2.4),
        matVelvet
    );
    velvetBacking.position.set(0, upperMidY, upperBackZ + L.backThick + 0.003 * S);
    const rearUpperPanel = makeMesh(
        'upper_rear_wainscot',
        makeRecessedPanel(L.shelfW - 0.12 * S, L.upperBayH - 0.10 * S, 0.022 * S, 0.045 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearUpperPanel.position.set(0, upperMidY, upperBackZ - 0.003 * S);
    upperGroup.add(backBoard, velvetBacking, rearUpperPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.shelfW * 0.5 - L.sideW * 0.5);
        const sideWall = markNamedPart(makeMesh(
            `upper_side_pilaster_${tag}`,
            makeRoundedBox(L.sideW, L.upperBayH, L.upperD, 0.012 * S, 2, smoothVal),
            matWood
        ));
        sideWall.position.set(px, upperMidY, upperCenterZ);
        const sideTrim = makeMesh(
            `upper_side_recess_${tag}`,
            makeRecessedPanel(0.022 * S, L.upperBayH - 0.12 * S, L.upperD - 0.09 * S, 0.028 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideTrim.position.set(sgn * (L.shelfW * 0.5 - 0.004 * S), upperMidY, upperCenterZ);
        const pilasterCap = makeMesh(`pilaster_brass_collar_${tag}`, makeRoundedBox(L.sideW + 0.016 * S, 0.026 * S, L.upperD + 0.016 * S, 0.006 * S, 1, 2.5), matBrass);
        pilasterCap.position.set(px, L.upperTopY - 0.022 * S, upperCenterZ);
        const pilasterBase = makeMesh(`pilaster_brass_plinth_${tag}`, makeRoundedBox(L.sideW + 0.016 * S, 0.026 * S, L.upperD + 0.016 * S, 0.006 * S, 1, 2.5), matBrass);
        pilasterBase.position.set(px, L.counterTopY + 0.014 * S, upperCenterZ);
        upperGroup.add(sideWall, sideTrim, pilasterCap, pilasterBase);
    }

    // 7. Tiered Shelves (Wood Frame + Glass Deck + Brass Edge Rail + Cove Light Strip)
    const shelfDeckD = L.upperD - L.backThick - 0.02 * S;
    const shelfDeckZ = upperBackZ + L.backThick + shelfDeckD * 0.5 + 0.006 * S;
    const shelfTopYs = [];

    for (let t = 0; t < L.shelfTiers; t++) {
        const sy = L.counterTopY + (t + 1) * L.tierGap;
        const deckTopY = sy + L.shelfThick * 0.5;
        shelfTopYs.push(deckTopY);

        const shelfBar = markNamedPart(makeMesh(
            `display_shelf_tier_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(upperInnerW + 0.016 * S, L.shelfThick, shelfDeckD, 0.007 * S, 2, smoothVal)),
            matWood
        ));
        shelfBar.position.set(0, sy, shelfDeckZ);

        const glassInsert = makeMesh(
            `display_shelf_glass_${t + 1}`,
            makeRoundedBox(upperInnerW - 0.05 * S, 0.010 * S, shelfDeckD - 0.05 * S, 0.003 * S, 1, 2.5),
            matGlass,
            false
        );
        glassInsert.position.set(0, deckTopY + 0.005 * S, shelfDeckZ);

        const brassRail = makeMesh(
            `shelf_brass_rail_${t + 1}`,
            makeRoundedBox(upperInnerW - 0.01 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        brassRail.position.set(0, sy, upperFrontZ - 0.006 * S);

        const coveStrip = makeMesh(
            `shelf_cove_led_${t + 1}`,
            makeRoundedBox(upperInnerW - 0.08 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4),
            matGlow,
            false
        );
        coveStrip.position.set(0, sy - L.shelfThick * 0.5 - 0.003 * S, upperFrontZ - 0.036 * S);

        upperGroup.add(shelfBar, glassInsert, brassRail, coveStrip);
    }

    // 8. Crown Cornice Header, Signage Plaque & Twin Brass Gallery Spotlights
    if (L.hasCrownHeader) {
        const crownBase = markNamedPart(makeMesh(
            'shelf_crown_frieze',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.03 * S, L.crownH * 0.62, L.upperD + 0.03 * S, 0.012 * S, 2, smoothVal)),
            matWood
        ));
        crownBase.position.set(0, L.upperTopY + L.crownH * 0.31, upperCenterZ + 0.008 * S);

        const crownCap = makeMesh(
            'shelf_crown_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.085 * S, L.crownH * 0.38, L.upperD + 0.085 * S, 0.016 * S, 2, smoothVal)),
            matWoodDark
        );
        crownCap.position.set(0, L.upperTopY + L.crownH * 0.81, upperCenterZ + 0.018 * S);
        upperGroup.add(crownBase, crownCap);

        // Front MUSEUM SHOP plaque mounted cleanly via mountOnBounds + mountSurfaceDecal
        const signW = Math.min(L.shelfW * 0.62, 0.88 * S);
        const signH = L.crownH * 0.50;
        const signFrame = markNamedPart(makeMesh(
            'museum_shop_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022 * S, 0.006 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(signFrame, crownBase, '+z', 0.002 * S, [0, 0, 0], upperGroup);
        mountSurfaceDecal('museum_shop_sign_decal', signFrame, matSignDecal, [signW * 0.92, signH * 0.82], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin brass gallery picture spotlights overhanging cornice
        const cowlGeo = makeLatheProfile([[0, 0.055 * S], [0.018 * S, 0.052 * S], [0.040 * S, 0], [0.034 * S, 0], [0.012 * S, 0.044 * S], [0, 0.044 * S]], 12);
        for (const sx of [-1, 1]) {
            const lx = sx * (L.shelfW * 0.28);
            const armY = L.totalH - 0.025 * S;
            makeStrutBetween(
                `gallery_lamp_arm_${sx > 0 ? 'l' : 'r'}`,
                [lx, armY, upperFrontZ + 0.01 * S],
                [lx, armY + 0.05 * S, upperFrontZ + 0.14 * S],
                0.009 * S, matBrass, { parent: upperGroup, embed: 0.012 * S }
            );
            const cowl = makeMesh(`gallery_lamp_cowl_${sx > 0 ? 'l' : 'r'}`, cowlGeo, matBrass);
            cowl.position.set(lx, armY + 0.018 * S, upperFrontZ + 0.15 * S);
            cowl.rotation.set(-0.38, 0, 0);
            const bulb = makeMesh(`gallery_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.016 * S, 0.028 * S, 0.007 * S, 1, 2.2), matGlow, false);
            bulb.position.set(lx, armY + 0.006 * S, upperFrontZ + 0.145 * S);
            upperGroup.add(cowl, bulb);
        }
        cowlGeo.dispose();
    } else {
        const flatCap = markNamedPart(makeMesh(
            'shelf_top_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.045 * S, L.crownH, L.upperD + 0.045 * S, 0.012 * S, 2, smoothVal)),
            matWoodDark
        ));
        flatCap.position.set(0, L.upperTopY + L.crownH * 0.5, upperCenterZ + 0.010 * S);
        upperGroup.add(flatCap);
    }

    // 9. Curated Museum Gift Shop Merchandise (Grounded on Counter & Each Shelf Tier)
    const spanX = upperInnerW * 0.34;
    const amphoraGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.016 * S], [0.022 * S, 0.035 * S],
        [0.054 * S, 0.095 * S], [0.046 * S, 0.145 * S], [0.022 * S, 0.168 * S],
        [0.032 * S, 0.192 * S], [0.024 * S, 0.195 * S], [0, 0.185 * S]
    ], 14);
    const domeGeo = makeLatheProfile([
        [0.062 * S, 0], [0.062 * S, 0.065 * S], [0.052 * S, 0.115 * S],
        [0.030 * S, 0.145 * S], [0, 0.155 * S]
    ], 14);

    // Countertop Hero Row (y = L.counterTopY)
    const counterZ = shelfDeckZ + 0.055 * S;
    const clocheBase = makeMesh('merch_cloche_base', makeRoundedBox(0.145 * S, 0.022 * S, 0.145 * S, 0.008 * S, 2, 2.5), matWoodDark);
    clocheBase.position.set(0, L.counterTopY + 0.011 * S, counterZ);
    const clocheRelic = makeMesh('merch_cloche_relic', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matBrass);
    clocheRelic.position.set(0, L.counterTopY + 0.068 * S, counterZ);
    clocheRelic.rotation.y = 0.45;
    const clocheDome = makeMesh('merch_cloche_dome', domeGeo, matGlass, false);
    clocheDome.position.set(0, L.counterTopY + 0.020 * S, counterZ);
    merchGroup.add(clocheBase, clocheRelic, clocheDome);

    const amphoraPlinth = makeMesh('merch_amphora_plinth', makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.5), matWoodDark);
    amphoraPlinth.position.set(-spanX, L.counterTopY + 0.011 * S, counterZ - 0.01 * S);
    const amphora = markNamedPart(makeMesh('merch_museum_amphora', amphoraGeo, matCeramic));
    amphora.position.set(-spanX, L.counterTopY + 0.020 * S, counterZ - 0.01 * S);
    merchGroup.add(amphoraPlinth, amphora);

    // Angled Exhibition Art Books on Counter Right
    const bookMats = [matBookA, matBookB, matBookC];
    for (let b = 0; b < 3; b++) {
        const bh = (0.175 - b * 0.014) * S;
        const book = makeMesh(`merch_counter_book_${b + 1}`, makeRoundedBox(0.034 * S, bh, 0.135 * S, 0.005 * S, 1, 2.5), bookMats[b]);
        book.position.set(spanX - 0.04 * S + b * 0.042 * S, L.counterTopY + bh * 0.5, counterZ);
        book.rotation.set(0, (rand() - 0.5) * 0.08, b === 2 ? -0.14 : 0);
        merchGroup.add(book);
    }

    // Tiered Shelf Curated Props
    const chaliceGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.014 * S, 0.024 * S], [0.012 * S, 0.072 * S],
        [0.042 * S, 0.115 * S], [0.046 * S, 0.155 * S], [0.038 * S, 0.158 * S], [0, 0.120 * S]
    ], 12);

    for (let t = 0; t < L.shelfTiers; t++) {
        const yBase = shelfTopYs[t] + 0.008 * S;
        const zMid = shelfDeckZ;
        if (t === 0) {
            // Tier 1: Framed Mini Art Print on Easel + Ceramic Souvenir Mug + Stacked Catalogs
            const easelFrame = markNamedPart(makeMesh('merch_art_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matBrass));
            easelFrame.position.set(-spanX * 0.72, yBase + 0.095 * S, zMid - 0.01 * S);
            easelFrame.rotation.set(-0.18, 0.14, 0);
            mountSurfaceDecal('merch_art_print_decal', easelFrame, matArtPrintDecal, [0.145 * S, 0.145 * S], { face: '+z', surfaceOffset: 0.004 });
            const easelFoot = makeMesh('merch_art_easel_foot', makeRoundedBox(0.14 * S, 0.016 * S, 0.08 * S, 0.005 * S, 1, 2.5), matWoodDark);
            easelFoot.position.set(-spanX * 0.72, yBase + 0.008 * S, zMid);
            merchGroup.add(easelFrame, easelFoot);

            const mug = makeMesh('merch_museum_mug', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.092 * S], [0.035 * S, 0.092 * S], [0, 0.078 * S]], 12), matCeramic);
            mug.position.set(0.02 * S, yBase, zMid + 0.015 * S);
            const mugHandle = makeMesh('merch_mug_handle', makeRoundedBox(0.026 * S, 0.052 * S, 0.012 * S, 0.005 * S, 1, 2.5), matBrass);
            mugHandle.position.set(0.062 * S, yBase + 0.048 * S, zMid + 0.015 * S);
            merchGroup.add(mug, mugHandle);

            for (let k = 0; k < 2; k++) {
                const flatBook = makeMesh(`merch_t1_folio_${k + 1}`, makeRoundedBox(0.18 * S, 0.032 * S, 0.14 * S, 0.006 * S, 1, 2.5), bookMats[k]);
                flatBook.position.set(spanX * 0.76, yBase + (0.016 + k * 0.032) * S, zMid);
                flatBook.rotation.y = (k === 0 ? 0.05 : -0.10);
                merchGroup.add(flatBook);
            }
        } else if (t === 1) {
            // Tier 2: Brass Armillary Globe + Gift Souvenir Tins + Mini Obelisk
            const globeStand = makeMesh('merch_globe_stand', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.014 * S, 0.055 * S], [0, 0.060 * S]], 12), matBrass);
            globeStand.position.set(0, yBase, zMid);
            const globeOrb = makeMesh('merch_globe_orb', new THREE.SphereGeometry(0.058 * S, 14, 10), matBookB);
            globeOrb.position.set(0, yBase + 0.115 * S, zMid);
            const globeRing = makeMesh('merch_globe_ring', new THREE.TorusGeometry(0.072 * S, 0.007 * S, 8, 20), matBrass);
            globeRing.position.set(0, yBase + 0.115 * S, zMid);
            globeRing.rotation.set(0.35, 0.25, 0.20);
            merchGroup.add(globeStand, globeOrb, globeRing);

            const tin1 = makeMesh('merch_souvenir_tin_a', makeRoundedBox(0.13 * S, 0.095 * S, 0.11 * S, 0.012 * S, 2, 2.5), matBookA);
            tin1.position.set(-spanX * 0.76, yBase + 0.0475 * S, zMid);
            tin1.rotation.y = 0.08;
            const obelisk = makeMesh('merch_mini_obelisk', makeRoundedBox(0.054 * S, 0.19 * S, 0.054 * S, 0.007 * S, 2, 2.5, 0.42), matMarble);
            obelisk.position.set(spanX * 0.76, yBase + 0.095 * S, zMid);
            merchGroup.add(tin1, obelisk);
        } else if (t === 2) {
            // Tier 3: Gilded Chalice + Ceramic Vase + Crystal Geode
            const chalice = makeMesh('merch_gilded_chalice', chaliceGeo, matBrass);
            chalice.position.set(-spanX * 0.72, yBase, zMid);
            const crystal = makeMesh('merch_crystal_geode', bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0))), matBookB);
            crystal.position.set(0.02 * S, yBase + 0.048 * S, zMid);
            crystal.rotation.set(0.25, 0.40, 0.15);
            const vase2 = makeMesh('merch_upper_vase', amphoraGeo, matCeramic);
            vase2.scale.set(0.84, 0.84, 0.84);
            vase2.position.set(spanX * 0.74, yBase, zMid);
            merchGroup.add(chalice, crystal, vase2);
        } else {
            // Tier 4 (grand_max): Collector Edition Boxes + Brass Artifact Pair
            for (const sx of [-1, 1]) {
                const collectorChalice = makeMesh(`merch_t4_chalice_${sx > 0 ? 'l' : 'r'}`, chaliceGeo, matBrass);
                collectorChalice.position.set(sx * spanX * 0.72, yBase, zMid);
                merchGroup.add(collectorChalice);
            }
            const collectorBox = makeMesh('merch_collector_folio_box', makeRoundedBox(0.24 * S, 0.11 * S, 0.15 * S, 0.012 * S, 2, 2.5), matBookA);
            collectorBox.position.set(0, yBase + 0.055 * S, zMid);
            merchGroup.add(collectorBox);
        }
    }

    amphoraGeo.dispose();
    domeGeo.dispose();
    chaliceGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    for (let s = 0; s < Math.min(3, shelfTopYs.length); s++) {
        addSocket(`slot_${s + 1}`, animGroup, [0, shelfTopYs[s] + 0.01 * S, shelfDeckZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    addSocket('top_stack', animGroup, [0, L.totalH, upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_shelf_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_shelf_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: golden_nectar_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'golden_nectar_bottle',
    name: 'Golden Nectar Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['nectar', 'honey', 'potion', 'bottle', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Golden Nectar',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.78, bodyHeight: 0.30, hasFiligreeCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Honey Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, bodyHeight: 0.24, hasFiligreeCage: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Ambrosia Amphora',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, bodyHeight: 0.36, hasFiligreeCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Sunfire Night Nectar',
            values: { rarity: 'epic', accentColor: '#FFB300', fillRatio: 0.80, bodyHeight: 0.31, hasFiligreeCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Blossom Draught',
            values: { rarity: 'epic', accentColor: '#FF6B4A', fillRatio: 0.65, bodyHeight: 0.28, hasFiligreeCage: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['honeycomb_alchemy_satchel', 'gilded_nectar_chalice', 'sunbloom_elixir_vial', 'royal_apothecary_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.36, 0.30);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasFiligreeCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { nectar: '#F2A93B', metal: '#B8C4D0', wax: '#D96B27', cork: '#9C6B3F', glass: '#FFF8E2' },
        epic: { nectar: '#FF9E2C', metal: '#D4A24C', wax: '#C93B4B', cork: '#8B5A32', glass: '#FFF5D6' },
        legendary: { nectar: '#FFC125', metal: '#E6B84C', wax: '#B8333E', cork: '#7D4F2A', glass: '#FFF7DC' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const bodyH = bodyHeight * S;
    const neckH = 0.098 * S;
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (bodyH - 0.036 * S) * fillRatio;

    const L = strictLayout({
        S,
        bodyH,
        neckH,
        rBelly: 0.148 * S,
        rBase: 0.096 * S,
        rNeck: 0.046 * S,
        liqBotY,
        liqTopY,
        corkBotY: bodyH + neckH * 0.42,
        corkTopY: bodyH + neckH + 0.066 * S,
        tagW: 0.062 * S,
        tagH: 0.074 * S,
        tagD: 0.010 * S,
        tagCenterY: bodyH * 0.46,
        sealY: bodyH * 0.56,
        rSeal: 0.030 * S
    });

    const matGlass = makeMat('mat_nectar_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_nectar_liquid', 'emissive_core', {
        color: nectarHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: nectarHex,
        emissiveIntensity: nightMode ? 1.18 : 0.28,
        dayEmissive: nectarHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: nectarHex,
        nightEmissiveIntensity: 1.18,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_nectar_gem', 'emissive_core', {
        color: nectarHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: nectarHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: nectarHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: nectarHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGold = makeMat('mat_nectar_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCork = makeMat('mat_nectar_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matWax = makeMat('mat_nectar_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.42,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matParchment = makeMat('mat_nectar_parchment', 'cloth_accent', {
        color: '#FFF4DC',
        roughness: 0.78,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_nectar_cord', 'secondary_trim', {
        color: '#6E4726',
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });

    const tagDecalMat = makeCanvasDecal('decal_nectar_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF5DF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B9832F';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5;
        const cy = h * 0.40;
        const rHex = w * 0.19;
        ctx.fillStyle = '#F5A623';
        ctx.strokeStyle = '#7A4A12';
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * rHex;
            const py = cy + Math.sin(a) * rHex;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.arc(cx, cy, rHex * 0.36, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A3614';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NECTAR', w * 0.5, h * 0.76, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.0 });

    const sealDecalMat = makeCanvasDecal('decal_wax_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#B8333E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C14E';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFE28A';
        ctx.lineWidth = 7;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = cx + Math.cos(a) * w * 0.22;
            const py = cy + Math.sin(a) * w * 0.22;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const nHex = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_nectar_gold) matByName.mat_nectar_gold.color.set(p.metal);
        if (matByName.mat_nectar_wax) matByName.mat_nectar_wax.color.set(p.wax);
        if (matByName.mat_nectar_cork) matByName.mat_nectar_cork.color.set(p.cork);
        if (matByName.mat_nectar_glass) matByName.mat_nectar_glass.color.set(p.glass);
        if (matByName.mat_nectar_liquid) {
            matByName.mat_nectar_liquid.color.set(nHex);
            setDayEmissive(matByName.mat_nectar_liquid, nHex, 0.28);
            setNightEmissive(matByName.mat_nectar_liquid, nHex, 1.18);
        }
        if (matByName.mat_nectar_gem) {
            matByName.mat_nectar_gem.color.set(nHex);
            setDayEmissive(matByName.mat_nectar_gem, nHex, 0.42);
            setNightEmissive(matByName.mat_nectar_gem, nHex, 1.45);
        }
    });

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y >= L.bodyH) return L.rNeck;
        const u = y / L.bodyH;
        const baseBlend = L.rBase * (1 - u) + L.rNeck * u;
        const bulb = (L.rBelly - baseBlend) * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.85)), 0.92);
        return baseBlend + Math.max(0, bulb);
    };

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 1.04, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.32, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH],
        [0, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPts = [[0, L.liqBotY]];
    const liqSteps = 10;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        const inset = i === 0 ? 0.78 : 0.86;
        liqPts.push([evalOuterR(y) * inset, y]);
    }
    liqPts.push([evalOuterR(L.liqTopY) * 0.72, L.liqTopY - 0.004 * S], [0, L.liqTopY - 0.006 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('nectar_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(L.liqTopY) * 0.84;
    const meniscusGeo = new THREE.TorusGeometry(rMeniscus * 0.94, 0.0055 * S, 8, 20);
    meniscusGeo.rotateX(Math.PI * 0.5);
    const meniscusMesh = makeMesh('nectar_meniscus_ring', meniscusGeo, matGem, false);
    meniscusMesh.position.y = L.liqTopY - 0.002 * S;
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, ang, yFrac, rFrac, sc] of [
        [1, 0.5, 0.28, 0.42, 1.0],
        [2, 2.2, 0.46, 0.48, 0.85],
        [3, 3.9, 0.64, 0.36, 0.72],
        [4, 5.1, 0.36, 0.50, 0.90],
        [5, 1.4, 0.78, 0.28, 0.65]
    ]) {
        const by = L.liqBotY + 0.018 * S + (L.liqTopY - L.liqBotY - 0.036 * S) * yFrac;
        const br = evalOuterR(by) * rFrac;
        const bub = makeMesh(`nectar_bubble_${bi}`, bubbleGeo, matGem, false);
        bub.position.set(Math.cos(ang) * br, by, Math.sin(ang) * br);
        bub.scale.setScalar(sc);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.corkBotY],
        [L.rNeck * 0.78, L.corkBotY],
        [L.rNeck * 0.94, L.bodyH + L.neckH + 0.010 * S],
        [L.rNeck * 1.14, L.corkTopY - 0.008 * S],
        [L.rNeck * 1.02, L.corkTopY],
        [0, L.corkTopY + 0.005 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('nectar_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, L.corkTopY - 0.014 * S],
        [L.rNeck * 1.18, L.corkTopY - 0.014 * S],
        [L.rNeck * 1.22, L.corkTopY - 0.002 * S],
        [L.rNeck * 0.96, L.corkTopY + 0.010 * S],
        [0, L.corkTopY + 0.012 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('nectar_wax_drip_cap', waxCapGeo, matWax)));
    waxCapGeo.dispose();

    const dripGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0.008 * S], [0.006 * S, 0.024 * S], [0.009 * S, 0.038 * S], [0, 0.042 * S]
    ], 8);
    for (const [di, ang, lenScale] of [
        [1, 0.45, 1.05],
        [2, 2.05, 0.82],
        [3, 3.65, 1.15],
        [4, 5.20, 0.90]
    ]) {
        const drip = makeMesh(`nectar_wax_drip_${di}`, dripGeo, matWax);
        const rDrip = L.rNeck * 1.12;
        drip.position.set(Math.cos(ang) * rDrip, L.corkTopY - 0.042 * S * lenScale, Math.sin(ang) * rDrip);
        drip.scale.set(1, lenScale, 1);
        animGroup.add(drip);
    }
    dripGeo.dispose();

    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY + 0.006 * S],
        [L.rNeck * 0.62, L.corkTopY + 0.006 * S],
        [L.rNeck * 0.50, L.corkTopY + 0.022 * S],
        [L.rNeck * 0.36, L.corkTopY + 0.024 * S],
        [0, L.corkTopY + 0.016 * S]
    ], 12));
    animGroup.add(makeMesh('nectar_stopper_collet', colletGeo, matGold));
    colletGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corkTopY + 0.036 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.8 }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
    gemRawGeo.scale(0.92, 1.28, 0.92);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('nectar_crown_gem', gemGeo, matGem, false)));
    gemGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('nectar_neck_collar', neckCollarGeo, matGold)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.009 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.009 * S]
    ], 16));
    animGroup.add(makeMesh('nectar_lip_rim', lipRingGeo, matGold));
    lipRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rv = makeMesh(`nectar_collar_rivet_${i + 1}`, rivetGeo, matGold);
        rv.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(
        () => L.rNeck * 1.04,
        L.bodyH + 0.050 * S,
        L.bodyH + L.neckH - 0.016 * S,
        { turns: 2.25, samples: 28, thickness: 0.009 * S, width: 0.009 * S, embed: 0.001 * S, startDeg: 0, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('nectar_neck_cord', cordGeo, matCord)));
    cordGeo.dispose();

    let rTagMax = 0;
    const tagBotY = L.tagCenterY - L.tagH * 0.5;
    const tagTopY = L.tagCenterY + L.tagH * 0.5;
    for (let k = 0; k <= 8; k++) {
        const ySample = tagBotY + (k / 8) * L.tagH;
        rTagMax = Math.max(rTagMax, evalOuterR(ySample));
    }
    const tagZ = rTagMax + 0.011 * S + L.tagD * 0.5;

    const tagStringPts = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const y = (L.bodyH + 0.054 * S) * (1 - t) + (tagTopY - 0.006 * S) * t;
        const rSurf = y >= L.bodyH ? L.rNeck * 1.24 : evalOuterR(y) + 0.010 * S;
        const z = Math.max(rSurf, tagZ * t + L.rNeck * 1.18 * (1 - t));
        tagStringPts.push([0, y, z]);
    }
    const tagStringGeo = makeTaperedTube(tagStringPts, 0.0045 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('nectar_tag_string', tagStringGeo, matCord));
    tagStringGeo.dispose();

    const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.3);
    const tagMesh = markNamedPart(makeMesh('nectar_hang_tag', tagGeo, matParchment));
    tagMesh.position.set(0, L.tagCenterY, tagZ);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    mountSurfaceDecal('nectar_tag_decal', tagMesh, tagDecalMat, [L.tagW * 0.88, L.tagH * 0.88], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const rSealHost = Math.max(
        evalOuterR(L.sealY - L.rSeal),
        evalOuterR(L.sealY),
        evalOuterR(L.sealY + L.rSeal)
    );
    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal * 0.96, 0], [L.rSeal, 0.007 * S], [L.rSeal * 0.88, 0.012 * S], [0, 0.012 * S]
    ], 16);
    sealGeo.rotateX(-Math.PI * 0.5);
    const backSealMesh = markNamedPart(makeMesh('nectar_back_wax_seal', sealGeo, matWax));
    backSealMesh.position.set(0, L.sealY, -(rSealHost + 0.006 * S));
    animGroup.add(backSealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('nectar_back_seal_decal', backSealMesh, sealDecalMat, [L.rSeal * 1.72, L.rSeal * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backTiePts = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const y = (L.bodyH + 0.052 * S) * (1 - t) + L.sealY * t;
        const rSurf = y >= L.bodyH ? L.rNeck * 1.24 : evalOuterR(y) + 0.009 * S;
        backTiePts.push([0, y, -Math.max(rSurf, rSealHost * t + L.rNeck * 1.15 * (1 - t))]);
    }
    const backTieGeo = makeTaperedTube(backTiePts, 0.0045 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('nectar_back_cord_tie', backTieGeo, matCord));
    backTieGeo.dispose();

    const knotGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.3);
    const knotMesh = makeMesh('nectar_back_cord_knot', knotGeo, matCord);
    knotMesh.position.set(0, L.bodyH + 0.062 * S, -(L.rNeck * 1.12));
    animGroup.add(knotMesh);
    knotGeo.dispose();

    if (hasFiligreeCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase + 0.016 * S, 0],
            [L.rBase + 0.020 * S, 0.018 * S],
            [L.rBase + 0.010 * S, 0.032 * S],
            [L.rBase * 0.88, 0.032 * S],
            [0, 0.012 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('nectar_base_ring', footRingGeo, matGold)));
        footRingGeo.dispose();

        const bandY = L.bodyH * 0.45;
        const rBand = evalOuterR(bandY) + 0.0075 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand - 0.003 * S, bandY - 0.012 * S],
            [rBand + 0.005 * S, bandY - 0.009 * S],
            [rBand + 0.005 * S, bandY + 0.009 * S],
            [rBand - 0.003 * S, bandY + 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('nectar_belly_band', bandGeo, matGold)));
        bandGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.010 * S);
                const r = (y >= L.bodyH ? L.rNeck * 1.18 : evalOuterR(y)) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', capEnds: true });
            animGroup.add(makeMesh(`nectar_cage_rib_${i + 1}`, ribGeo, matGold));
            ribGeo.dispose();

            const yClasp = L.bodyH * 0.78;
            const rClasp = evalOuterR(yClasp) + 0.010 * S;
            const clasp = makeMesh(`nectar_shoulder_clasp_${i + 1}`, claspGeo, matGold);
            clasp.position.set(c * rClasp, yClasp, s * rClasp);
            clasp.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const [si, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * (L.rNeck * 1.14), L.bodyH + 0.028 * S, 0],
                [sgn * (L.rBelly * 0.78), L.bodyH + 0.036 * S, 0],
                [sgn * (L.rBelly + 0.044 * S), L.bodyH * 0.78, 0],
                [sgn * (L.rBelly + 0.040 * S), L.bodyH * 0.56, 0],
                [sgn * (rBand + 0.002 * S), bandY, 0]
            ];
            const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.0105 * S, 0.0095 * S, 0.009 * S, 0.0085 * S], 14, 8, { profile: 'round', capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`nectar_handle_${si}`, handleGeo, matGold)));
            handleGeo.dispose();

            const topBoss = makeMesh(`nectar_handle_top_boss_${si}`, bossGeo, matGold);
            topBoss.position.set(sgn * (L.rNeck * 1.24), L.bodyH + 0.028 * S, 0);
            animGroup.add(topBoss);

            const botBoss = makeMesh(`nectar_handle_bot_boss_${si}`, bossGeo, matGold);
            botBoss.position.set(sgn * (rBand + 0.005 * S), bandY, 0);
            animGroup.add(botBoss);
        }
        bossGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nectar_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
// Asset: shaped_lunar_glass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted crescent-moon lunar glass vessel with opaque glowing meniscus elixir, moonstone cork, celestial cradle, orbiting halo & star core.

export const meta = {
    id: 'shaped_lunar_glass',
    name: 'Shaped Lunar Glass',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['lunar', 'glass', 'crescent', 'moon', 'potion', 'elixir', 'alchemy', 'celestial', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.88, step: 0.08 },
        crescentWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasLunarCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twilight Lunar Glass',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, crescentWidth: 1.0, hasLunarCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Dew Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, crescentWidth: 0.85, hasLunarCradle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Eclipse Chalice',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, crescentWidth: 1.20, hasLunarCradle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Astral Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, crescentWidth: 1.05, hasLunarCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Blood Crescent',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.62, crescentWidth: 1.15, hasLunarCradle: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['celestial_astrolabe_lantern', 'starlight_mana_chalice', 'eclipse_runic_orb', 'alchemist_moon_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
    const crescentWidth = clamp(options.crescentWidth, 0.85, 1.20, 1.0);
    const hasLunarCradle = options.hasLunarCradle !== undefined ? Boolean(options.hasLunarCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, crescentWidth, hasLunarCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            liquid: '#4CC9F0', metal: '#B8C4D0', stone: '#4A5568',
            velvet: '#2B4270', cork: '#8D6748', glass: '#DCF2FF', parchment: '#EDE3CE'
        },
        epic: {
            liquid: '#9D6BFF', metal: '#D4A24C', stone: '#464257',
            velvet: '#3F2A68', cork: '#7D5438', glass: '#E2E9FF', parchment: '#F2E5C8'
        },
        legendary: {
            liquid: '#FF4D7D', metal: '#E6B84C', stone: '#4B3A42',
            velvet: '#6E1E38', cork: '#6A422B', glass: '#FFE8F0', parchment: '#F4DFC2'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const rCrescentVal = 0.142 * S * crescentWidth;
    const plinthHVal = 0.048 * S;
    const crescentCenterYVal = plinthHVal + rCrescentVal * 0.96;

    const L = strictLayout({
        S,
        fillRatio,
        crescentWidth,
        hasLunarCradle,
        plinthH: plinthHVal,
        rPlinth: 0.118 * S,
        rCrescent: rCrescentVal,
        crescentCenterY: crescentCenterYVal,
        glassDepth: 0.068 * S,
        glassBevel: 0.011 * S,
        innerOffsetX: rCrescentVal * 0.44,
        rInner: rCrescentVal * 0.78,
        neckBaseY: crescentCenterYVal + rCrescentVal - 0.018 * S,
        neckH: 0.088 * S,
        rNeck: 0.036 * S,
        rOrbit: rCrescentVal + 0.056 * S,
        coreX: rCrescentVal * 0.24,
        coreY: crescentCenterYVal + 0.004 * S
    });

    const matGlass = makeMat('mat_lunar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_lunar_elixir', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.38 : 0.34,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.34,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    const matMetal = makeMat('mat_lunar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_lunar_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_lunar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCork = makeMat('mat_lunar_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_lunar_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.74, metalness: 0.0, microKind: 'cloth'
    });

    const decalPhaseMat = makeCanvasDecal('decal_lunar_phase', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#1B2038';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C66D';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.arc(cx - w * 0.02, cy, rad * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B2038';
        ctx.beginPath();
        ctx.arc(cx + w * 0.10, cy - w * 0.02, rad * 0.40, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8BE9FD';
        for (const [sx, sy, sr] of [[0.68, 0.34, 0.045], [0.74, 0.52, 0.032], [0.64, 0.66, 0.036]]) {
            ctx.beginPath();
            ctx.arc(w * sx, h * sy, w * sr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.15,
        nightEmissive: liqHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalTagMat = makeCanvasDecal('decal_lunar_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5428';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3C2716';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2E5C8';
        ctx.beginPath();
        ctx.arc(w * 0.56, h * 0.38, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A1E';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('LUNA', w * 0.5, h * 0.80, w * 0.72);
    }, { size: 256, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_lunar_glass) matByName.mat_lunar_glass.color.set(p.glass);
        if (matByName.mat_lunar_metal) matByName.mat_lunar_metal.color.set(p.metal);
        if (matByName.mat_lunar_plinth) matByName.mat_lunar_plinth.color.set(p.stone);
        if (matByName.mat_lunar_velvet) matByName.mat_lunar_velvet.color.set(p.velvet);
        if (matByName.mat_lunar_cork) matByName.mat_lunar_cork.color.set(p.cork);
        if (matByName.mat_lunar_parchment) matByName.mat_lunar_parchment.color.set(p.parchment);
        if (matByName.mat_lunar_elixir) {
            matByName.mat_lunar_elixir.color.set(g);
            setDayEmissive(matByName.mat_lunar_elixir, g, 0.34);
            setNightEmissive(matByName.mat_lunar_elixir, g, 1.38);
        }
        if (matByName.decal_lunar_phase) {
            setDayEmissive(matByName.decal_lunar_phase, g, 0.15);
            setNightEmissive(matByName.decal_lunar_phase, g, 0.85);
        }
    });

    const buildCrescentPoints = (rOut, rIn, dxIn, aTop, aBot, outerSeg, innerSeg) => {
        const pts = [];
        for (let i = 0; i <= outerSeg; i++) {
            const a = aTop + (i / outerSeg) * (aBot - aTop);
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        const pBotOut = pts[pts.length - 1];
        const pTopOut = pts[0];
        const aInBot = Math.atan2(pBotOut[1], pBotOut[0] - dxIn);
        const aInTop = Math.atan2(pTopOut[1], pTopOut[0] - dxIn);
        const aInBotPos = aInBot < 0 ? aInBot + Math.PI * 2 : aInBot;
        const pBotIn = [dxIn + Math.cos(aInBotPos) * rIn, Math.sin(aInBotPos) * rIn];
        pts.push([(pBotOut[0] + pBotIn[0]) * 0.5 + 0.004 * S, (pBotOut[1] + pBotIn[1]) * 0.5 - 0.003 * S]);
        for (let i = 0; i <= innerSeg; i++) {
            const a = aInBotPos - (i / innerSeg) * (aInBotPos - aInTop);
            pts.push([dxIn + Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        const pTopIn = pts[pts.length - 1];
        pts.push([(pTopOut[0] + pTopIn[0]) * 0.5 + 0.004 * S, (pTopOut[1] + pTopIn[1]) * 0.5 + 0.003 * S]);
        return pts;
    };

    const clipPolyBelowY = (poly, yMax) => {
        const out = [];
        const n = poly.length;
        for (let i = 0; i < n; i++) {
            const a = poly[i];
            const b = poly[(i + 1) % n];
            const aIn = a[1] <= yMax;
            const bIn = b[1] <= yMax;
            if (aIn && bIn) {
                out.push(b);
            } else if (aIn && !bIn) {
                const t = (yMax - a[1]) / (b[1] - a[1]);
                out.push([a[0] + (b[0] - a[0]) * t, yMax]);
            } else if (!aIn && bIn) {
                const t = (yMax - a[1]) / (b[1] - a[1]);
                out.push([a[0] + (b[0] - a[0]) * t, yMax]);
                out.push(b);
            }
        }
        return out;
    };

    // 1. Primary Sculpted Crescent Glass Vessel & Opaque Glowing Meniscus Elixir
    const aTop = 0.34 * Math.PI;
    const aBot = 1.66 * Math.PI;
    const outerCrescentPts = buildCrescentPoints(L.rCrescent, L.rInner, L.innerOffsetX, aTop, aBot, 22, 18);
    const glassCrescentGeo = makeBeveledExtrude(outerCrescentPts, L.glassDepth, L.glassBevel, {
        axis: 'z', bevelSegments: 3, smoothBevel: true
    });
    const glassCrescentMesh = markNamedPart(makeMesh('lunar_glass_body', glassCrescentGeo, matGlass, false));
    glassCrescentMesh.position.set(0, L.crescentCenterY, 0);
    animGroup.add(glassCrescentMesh);
    glassCrescentGeo.dispose();

    const rOutE = L.rCrescent - 0.013 * S;
    const rInE = L.rInner + 0.013 * S;
    const fullElixirPts = buildCrescentPoints(rOutE, rInE, L.innerOffsetX, aTop + 0.04, aBot - 0.04, 18, 14);
    const liqLocalTopY = -rOutE + (2 * rOutE) * L.fillRatio;
    const clippedElixirPts = clipPolyBelowY(fullElixirPts, liqLocalTopY);
    const elixirGeo = makeBeveledExtrude(clippedElixirPts, L.glassDepth - 0.026 * S, L.glassBevel * 0.48, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const elixirMesh = markNamedPart(makeMesh('lunar_inner_elixir', elixirGeo, matLiquid, false));
    elixirMesh.position.set(0, L.crescentCenterY, 0);
    animGroup.add(elixirMesh);
    elixirGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [bi, ang, radFrac, bz, bs] of [
        [1, 0.92 * Math.PI, 0.72, 0.008, 1.0],
        [2, 1.12 * Math.PI, 0.68, -0.009, 0.85],
        [3, 1.32 * Math.PI, 0.74, 0.006, 0.75],
        [4, 0.78 * Math.PI, 0.78, -0.007, 0.68]
    ]) {
        const by = Math.sin(ang) * rOutE * radFrac;
        if (by < liqLocalTopY - 0.014 * S) {
            const bub = makeMesh(`lunar_elixir_bubble_${bi}`, bubbleGeo, matLiquid, false);
            bub.position.set(Math.cos(ang) * rOutE * radFrac, L.crescentCenterY + by, bz * S);
            bub.scale.setScalar(bs);
            animGroup.add(bub);
        }
    }
    bubbleGeo.dispose();

    // 2. Sculpted Glass Neck, Brass Collar, Flared Lip & Moonstone Cork Stopper
    const neckGeo = makeLatheProfile([
        [L.rNeck * 0.76, L.neckBaseY], [L.rNeck * 1.02, L.neckBaseY],
        [L.rNeck * 0.96, L.neckBaseY + L.neckH * 0.76], [L.rNeck * 1.24, L.neckBaseY + L.neckH],
        [L.rNeck * 0.80, L.neckBaseY + L.neckH], [L.rNeck * 0.80, L.neckBaseY + L.neckH * 0.25]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('lunar_glass_neck', neckGeo, matGlass, false)));
    neckGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.94, L.neckBaseY + 0.008 * S], [L.rNeck * 1.28, L.neckBaseY + 0.014 * S],
        [L.rNeck * 1.28, L.neckBaseY + 0.040 * S], [L.rNeck * 0.94, L.neckBaseY + 0.044 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('lunar_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.neckBaseY + L.neckH - 0.010 * S], [L.rNeck * 1.30, L.neckBaseY + L.neckH - 0.005 * S],
        [L.rNeck * 1.30, L.neckBaseY + L.neckH + 0.008 * S], [L.rNeck * 0.86, L.neckBaseY + L.neckH + 0.008 * S]
    ], 14));
    animGroup.add(makeMesh('lunar_lip_rim', lipRimGeo, matMetal));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const stud = makeMesh(`lunar_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.neckBaseY + 0.026 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.neckBaseY + L.neckH * 0.45], [L.rNeck * 0.76, L.neckBaseY + L.neckH * 0.45],
        [L.rNeck * 1.04, L.neckBaseY + L.neckH + 0.048 * S], [0, L.neckBaseY + L.neckH + 0.054 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('lunar_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckBaseY + L.neckH + 0.048 * S], [L.rNeck * 0.82, L.neckBaseY + L.neckH + 0.048 * S],
        [L.rNeck * 0.62, L.neckBaseY + L.neckH + 0.068 * S], [0, L.neckBaseY + L.neckH + 0.068 * S]
    ], 10));
    animGroup.add(makeMesh('lunar_cork_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const stopperGem = markNamedPart(makeMesh('lunar_stopper_gem', gemGeo, matLiquid, false));
    stopperGem.position.set(0, L.neckBaseY + L.neckH + 0.082 * S, 0);
    stopperGem.scale.set(0.92, 1.25, 0.92);
    animGroup.add(stopperGem);
    gemGeo.dispose();

    // 3. Stepped Stone Plinth, Velvet Cushion, Cradle Prongs & Front/Back Medallions
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.46],
        [L.rPlinth * 0.88, L.plinthH * 0.64], [L.rPlinth * 0.84, L.plinthH], [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('lunar_base_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.86, L.plinthH * 0.46], [L.rPlinth * 1.04, L.plinthH * 0.50],
        [L.rPlinth * 1.04, L.plinthH * 0.68], [L.rPlinth * 0.84, L.plinthH * 0.72]
    ], 16));
    animGroup.add(makeMesh('lunar_base_ring', baseRingGeo, matMetal));
    baseRingGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinth * 0.74, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.70, L.plinthH + 0.012 * S], [0, L.plinthH + 0.014 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('lunar_base_velvet', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    for (const [side, sgn] of [['front', 1], ['back', -1]]) {
        const zFace = sgn * (L.glassDepth * 0.5 + L.glassBevel + 0.006 * S);
        const prongPts = [
            [-0.032 * S, L.plinthH * 0.55, sgn * L.rPlinth * 0.78],
            [-0.022 * S, L.plinthH + 0.022 * S, zFace],
            [0.022 * S, L.plinthH + 0.022 * S, zFace],
            [0.032 * S, L.plinthH * 0.55, sgn * L.rPlinth * 0.78]
        ];
        const prongGeo = makeTaperedTube(prongPts, 0.0075 * S, 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`lunar_cradle_prong_${side}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.5));
    const frontMedallion = markNamedPart(makeMesh('lunar_front_medallion', medallionGeo, matMetal));
    frontMedallion.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.96);
    animGroup.add(frontMedallion);
    mountSurfaceDecal('lunar_phase_decal', frontMedallion, decalPhaseMat, [0.030 * S, 0.030 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rearClasp = makeMesh('lunar_rear_clasp', medallionGeo, matMetal);
    rearClasp.position.set(0, L.plinthH * 0.54, -L.rPlinth * 0.96);
    animGroup.add(rearClasp);
    medallionGeo.dispose();

    // 4. Floating Celestial Star Core (core_pivot) Nestled Inside Crescent Bay
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.coreX, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.9 }
    });
    markNamedPart(corePivot);

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const coreCrystal = markNamedPart(makeMesh('lunar_core_crystal', coreCrystalGeo, matLiquid, false));
    coreCrystal.scale.set(0.86, 1.32, 0.86);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.040 * S, 0.0042 * S, 8, 20);
    const coreRingA = makeMesh('lunar_core_ring_a', coreRingGeo, matMetal);
    coreRingA.rotation.set(0.42, 0, 0.25);
    coreRingA.userData.allowFloat = true;
    corePivot.add(coreRingA);

    const coreRingB = makeMesh('lunar_core_ring_b', coreRingGeo, matMetal);
    coreRingB.rotation.set(-0.48, 0.65, -0.30);
    coreRingB.userData.allowFloat = true;
    corePivot.add(coreRingB);
    coreRingGeo.dispose();

    // 5. Optional Celestial Cradle Ribs, Orbiting Astrolabe Ring & Hanging Rune Tag
    if (L.hasLunarCradle) {
        const ribR = L.rCrescent + L.glassBevel + 0.007 * S;
        const ribZ = L.glassDepth * 0.5 + L.glassBevel + 0.006 * S;
        for (const [side, sgn] of [['front', 1], ['back', -1]]) {
            const arcPts = [];
            for (let k = 0; k <= 10; k++) {
                const a = (0.56 + (k / 10) * 0.96) * Math.PI;
                arcPts.push([Math.cos(a) * ribR, L.crescentCenterY + Math.sin(a) * ribR, sgn * ribZ * 0.45]);
            }
            const ribGeo = makeTaperedTube(arcPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`lunar_cradle_rib_${side}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crescentCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.24, 0, -0.18] });

        const haloGeo = new THREE.TorusGeometry(L.rOrbit, 0.0062 * S, 10, 32);
        const haloMesh = markNamedPart(makeMesh('lunar_orbit_ring', haloGeo, matMetal));
        haloMesh.rotation.x = Math.PI * 0.5;
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const bead = makeMesh(`lunar_orbit_bead_${i + 1}`, beadGeo, i % 2 === 0 ? matLiquid : matMetal, false);
            bead.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            bead.userData.allowFloat = true;
            ringOffset.add(bead);
        }
        beadGeo.dispose();

        const tagX = -(L.rCrescent + L.glassBevel + 0.022 * S);
        const tagY = L.crescentCenterY + L.rCrescent * 0.34;
        const tagZ = 0.018 * S;
        const chainGeo = makeTaperedTube([
            [-L.rNeck * 1.15, L.neckBaseY + 0.026 * S, 0.012 * S],
            [tagX * 0.58, L.neckBaseY - 0.010 * S, tagZ * 0.85],
            [tagX, tagY + 0.026 * S, tagZ]
        ], 0.0038 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('lunar_tag_chain', chainGeo, matMetal));
        chainGeo.dispose();

        const tagMesh = markNamedPart(makeMesh('lunar_hang_tag', makeRoundedBox(0.044 * S, 0.058 * S, 0.009 * S, 0.0035 * S, 2, 2.4), matParchment));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0, -0.22, 0.08);
        animGroup.add(tagMesh);
        mountSurfaceDecal('lunar_tag_decal', tagMesh, decalTagMat, [0.036 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.crescentCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lunar_glass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
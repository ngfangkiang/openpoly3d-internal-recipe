// Asset: double_jump_feather | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: Sculpted double-jump hero plume, twin companion winglet, skinned ribbon tassel, faceted wind crystal core, orbiting wind-draft rings, and grounded rune plinth.

export const meta = {
    id: 'double_jump_feather',
    name: 'Double Jump Feather',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_mobility', 'double_jump_buff'],
    sceneTags: ['feather', 'double_jump', 'powerup', 'pickup', 'wind', 'platformer', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumeSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasWindRings: { type: 'boolean', group: 'structure', default: true },
        hasTwinPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Zephyr Plume', values: { rarity: 'epic', accentColor: '', plumeSpan: 1.0, hasWindRings: true, hasTwinPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Breeze Quill', values: { rarity: 'common', accentColor: '', plumeSpan: 0.78, hasWindRings: false, hasTwinPlume: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Solar Phoenix Crest', values: { rarity: 'legendary', accentColor: '', plumeSpan: 1.25, hasWindRings: true, hasTwinPlume: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Gale Relic', values: { rarity: 'epic', accentColor: '#00E5FF', plumeSpan: 1.05, hasWindRings: true, hasTwinPlume: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Amber Twin Pinion', values: { rarity: 'rare', accentColor: '#FF9E2C', plumeSpan: 1.10, hasWindRings: false, hasTwinPlume: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['speed_boost_boots', 'shield_bubble_orb', 'magnet_coin_charm', 'star_invincibility_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFeatherGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumeSpan = clamp(options.plumeSpan, 0.78, 1.25, 1.0);
    const hasWindRings = options.hasWindRings !== undefined ? Boolean(options.hasWindRings) : true;
    const hasTwinPlume = options.hasTwinPlume !== undefined ? Boolean(options.hasTwinPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumeSpan, hasWindRings, hasTwinPlume, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { plume: '#EEF5FB', tip: '#8FD3F4', cloth: '#3B8C5A', metal: '#B8C4D0', stone: '#7A828E', core: '#00E5FF' },
        rare: { plume: '#E3F2FD', tip: '#2F6FD6', cloth: '#2F6FD6', metal: '#D4A24C', stone: '#687382', core: '#38BDF8' },
        epic: { plume: '#FFF6E5', tip: '#56CCF2', cloth: '#C93B4B', metal: '#D4A24C', stone: '#5F6674', core: '#00E5FF' },
        legendary: { plume: '#FFF6E5', tip: '#FF9E2C', cloth: '#C93B4B', metal: '#E6B84C', stone: '#525964', core: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rPlinthVal = 0.112 * S;
    const plinthHVal = 0.056 * S;
    const collarYVal = plinthHVal + 0.068 * S;
    const plumeLenVal = 0.36 * S * plumeSpan;
    const vaneWVal = 0.155 * S * plumeSpan;
    const maxBodyOuterRVal = Math.max(rPlinthVal, vaneWVal * 0.62 + (hasTwinPlume ? 0.042 * S * plumeSpan : 0.015 * S));
    const rRing1Val = maxBodyOuterRVal + 0.052 * S;
    const rRing2Val = maxBodyOuterRVal + 0.072 * S;

    const L = strictLayout({
        S,
        plumeSpan,
        rPlinth: rPlinthVal,
        plinthH: plinthHVal,
        rDeckTop: rPlinthVal * 0.78,
        rSocket: 0.036 * S,
        socketH: 0.042 * S,
        collarY: collarYVal,
        rCollar: 0.032 * S,
        rQuill: 0.011 * S,
        plumeLen: plumeLenVal,
        vaneW: vaneWVal,
        vaneThick: 0.016 * S,
        rCore: 0.025 * S,
        coreZ: 0.036 * S,
        rRivet: 0.0065 * S,
        rMote: 0.011 * S,
        maxBodyOuterR: maxBodyOuterRVal,
        rRing1: rRing1Val,
        rRing2: rRing2Val,
        ring1Y: collarYVal + plumeLenVal * 0.42,
        ring2Y: collarYVal + plumeLenVal * 0.64,
        centerY: collarYVal + plumeLenVal * 0.38
    });

    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matQuill = makeMat('mat_feather_quill', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.42, metalness: 0.03, aoMode: 'warm'
    });
    const matPlumeMain = makeMat('mat_feather_plume', 'primary_surface', {
        color: pal.plume, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matPlumeTip = makeMat('mat_feather_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.36, metalness: 0.08, aoMode: 'warm'
    });
    const matCloth = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wind_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matWindRing = makeMat('mat_wind_ring', 'emissive_core', {
        color: coreHex, roughness: 0.18, metalness: 0.10, aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.85, 1.25]
    });

    const sigilDecalMat = makeCanvasDecal('mat_plinth_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B4250';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const dy of [-0.14, 0.12]) {
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.34, cy + r * (dy + 0.16));
            ctx.lineTo(cx, cy + r * (dy - 0.12));
            ctx.lineTo(cx + r * 0.34, cy + r * (dy + 0.16));
            ctx.stroke();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2X', cx, cy + r * 0.56, w * 0.48);
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.metal);
        if (matByName.mat_feather_plume) matByName.mat_feather_plume.color.set(p.plume);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.tip);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.cloth);
        if (matByName.mat_wind_core) {
            matByName.mat_wind_core.color.set(cHex);
            setDayEmissive(matByName.mat_wind_core, cHex, 0.42);
            setNightEmissive(matByName.mat_wind_core, cHex, 1.55);
        }
        if (matByName.mat_wind_ring) {
            matByName.mat_wind_ring.color.set(cHex);
            setDayEmissive(matByName.mat_wind_ring, cHex, 0.28);
            setNightEmissive(matByName.mat_wind_ring, cHex, 1.25);
        }
        if (matByName.mat_plinth_sigil_decal) {
            setDayEmissive(matByName.mat_plinth_sigil_decal, cHex, 0.18);
            setNightEmissive(matByName.mat_plinth_sigil_decal, cHex, 0.95);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.90, L.plinthH * 0.56],
        [L.rPlinth * 0.86, L.plinthH * 0.84],
        [L.rDeckTop, L.plinthH],
        [0, L.plinthH]
    ], 18));
    const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.34],
        [L.rPlinth * 1.04, L.plinthH * 0.34],
        [L.rPlinth * 1.04, L.plinthH * 0.56],
        [L.rPlinth * 0.94, L.plinthH * 0.64],
        [0, L.plinthH * 0.64]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_rim', plinthRimGeo, matMetal)));
    plinthRimGeo.dispose();

    const decalDiam = L.rDeckTop * 2 * 0.86;
    mountSurfaceDecal('plinth_wind_sigil_decal', plinthMesh, sigilDecalMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * L.rPlinth * 0.96, L.plinthH * 0.14, s * L.rPlinth * 0.96],
            [c * L.rPlinth * 1.06, L.plinthH * 0.58, s * L.rPlinth * 1.06],
            [c * L.rPlinth * 0.86, L.plinthH * 1.04, s * L.rPlinth * 0.86]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`plinth_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    const socketCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.010 * S],
        [L.rSocket * 1.18, L.plinthH - 0.010 * S],
        [L.rSocket * 0.86, L.plinthH + L.socketH * 0.52],
        [L.rSocket * 1.10, L.plinthH + L.socketH],
        [L.rSocket * 0.68, L.plinthH + L.socketH * 1.12],
        [0, L.plinthH + L.socketH * 1.12]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('plinth_socket_cup', socketCupGeo, matMetal)));
    socketCupGeo.dispose();

    const quillPts = [
        [0, L.plinthH + 0.008 * S, 0],
        [0.004 * S, L.collarY, 0.004 * S],
        [-0.012 * S * plumeSpan, L.collarY + L.plumeLen * 0.34, 0.010 * S],
        [-0.022 * S * plumeSpan, L.collarY + L.plumeLen * 0.68, 0.004 * S],
        [-0.008 * S * plumeSpan, L.collarY + L.plumeLen * 0.96, -0.012 * S]
    ];
    const quillRadii = [L.rQuill * 0.92, L.rQuill * 1.12, L.rQuill * 0.86, L.rQuill * 0.54, L.rQuill * 0.24];
    const quillGeo = makeTaperedTube(quillPts, quillRadii, 16, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('feather_quill_shaft', quillGeo, matQuill)));
    quillGeo.dispose();

    const mainVaneGroup = makeGroup('feather_main_vane_group');
    mainVaneGroup.position.set(0, L.collarY + 0.012 * S, 0.004 * S);
    mainVaneGroup.rotation.set(-Math.PI * 0.5, 0, 0.05);
    animGroup.add(mainVaneGroup);

    const primaryVaneGeo = makeFeatherGeo(L.plumeLen * 0.96, L.vaneW, L.vaneThick, {
        segL: 8, ringPts: 8, droop: 0.024 * S, curveX: -0.022 * S * plumeSpan,
        side: 'l', asymmetry: 0.24, tipSharpness: 0.65, style: 'plume_phoenix'
    });
    mainVaneGroup.add(markNamedPart(makeMesh('feather_vane_primary', primaryVaneGeo, matPlumeMain)));
    primaryVaneGeo.dispose();

    const upperTipGeo = makeFeatherGeo(L.plumeLen * 0.54, L.vaneW * 0.82, L.vaneThick * 0.85, {
        segL: 7, ringPts: 8, droop: 0.018 * S, curveX: -0.012 * S * plumeSpan,
        side: 'l', asymmetry: 0.18, tipSharpness: 0.78, style: 'avian_organic'
    });
    const upperTipMesh = markNamedPart(makeMesh('feather_vane_upper_tip', upperTipGeo, matPlumeTip));
    upperTipMesh.position.set(-0.006 * S * plumeSpan, -0.009 * S, L.plumeLen * 0.46);
    mainVaneGroup.add(upperTipMesh);
    upperTipGeo.dispose();

    const barbLGeo = makeFeatherGeo(L.plumeLen * 0.44, L.vaneW * 0.52, L.vaneThick * 0.72, {
        segL: 6, ringPts: 6, droop: 0.014 * S, curveX: 0.018 * S * plumeSpan,
        side: 'l', asymmetry: 0.28, tipSharpness: 0.72, style: 'avian_organic'
    });
    const barbLMesh = makeMesh('feather_vane_barbs_l', barbLGeo, matPlumeTip);
    barbLMesh.position.set(0.016 * S * plumeSpan, 0.008 * S, L.plumeLen * 0.16);
    barbLMesh.rotation.set(0.06, 0.26, 0.08);
    mainVaneGroup.add(barbLMesh);
    barbLGeo.dispose();

    const barbRGeo = makeFeatherGeo(L.plumeLen * 0.48, L.vaneW * 0.54, L.vaneThick * 0.72, {
        segL: 6, ringPts: 6, droop: 0.015 * S, curveX: -0.020 * S * plumeSpan,
        side: 'r', asymmetry: 0.28, tipSharpness: 0.72, style: 'avian_organic'
    });
    const barbRMesh = makeMesh('feather_vane_barbs_r', barbRGeo, matPlumeMain);
    barbRMesh.position.set(-0.018 * S * plumeSpan, 0.009 * S, L.plumeLen * 0.22);
    barbRMesh.rotation.set(-0.04, -0.24, -0.08);
    mainVaneGroup.add(barbRMesh);
    barbRGeo.dispose();

    if (hasTwinPlume) {
        const twinGroup = makeGroup('feather_twin_plume_group');
        twinGroup.position.set(0.022 * S, L.collarY + 0.004 * S, -0.008 * S);
        twinGroup.rotation.set(0.04, -0.18, -0.34);
        animGroup.add(twinGroup);

        const twinShaftGeo = makeTaperedTube([
            [-0.008 * S, -0.012 * S, 0],
            [0.004 * S, L.plumeLen * 0.26, 0.004 * S],
            [0.012 * S, L.plumeLen * 0.54, -0.006 * S]
        ], [L.rQuill * 0.68, L.rQuill * 0.52, L.rQuill * 0.20], 10, 6, { profile: 'round' });
        twinGroup.add(makeMesh('feather_twin_shaft', twinShaftGeo, matQuill));
        twinShaftGeo.dispose();

        const twinVaneGeo = makeFeatherGeo(L.plumeLen * 0.56, L.vaneW * 0.62, L.vaneThick * 0.78, {
            segL: 7, ringPts: 6, droop: 0.016 * S, curveX: 0.014 * S * plumeSpan,
            side: 'r', asymmetry: 0.26, tipSharpness: 0.74, style: 'plume_phoenix'
        });
        const twinVaneMesh = markNamedPart(makeMesh('feather_twin_vane', twinVaneGeo, matPlumeTip));
        twinVaneMesh.rotation.set(-Math.PI * 0.5, 0, 0);
        twinGroup.add(twinVaneMesh);
        twinVaneGeo.dispose();

        const chevPts = [
            [-0.038 * S, 0], [0, 0.028 * S], [0.038 * S, 0],
            [0.026 * S, -0.009 * S], [0, 0.011 * S], [-0.026 * S, -0.009 * S]
        ];
        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.008 * S, 0.002 * S, {
            bevelSegments: 2, cornerRadius: 0.002 * S
        }));
        for (const [ci, cyOff] of [[1, 0.048 * S], [2, 0.078 * S]]) {
            const chevMesh = makeMesh(`feather_jump_chevron_${ci}`, chevGeo, matMetal);
            chevMesh.position.set(0, L.collarY + cyOff, 0.022 * S);
            chevMesh.scale.setScalar(ci === 1 ? 1.0 : 0.78);
            animGroup.add(chevMesh);
        }
        chevGeo.dispose();
    }

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + L.socketH * 0.65],
        [L.rCollar * 0.72, L.plinthH + L.socketH * 0.65],
        [L.rCollar * 1.12, L.collarY - 0.012 * S],
        [L.rCollar * 1.24, L.collarY + 0.012 * S],
        [L.rCollar * 0.92, L.collarY + 0.032 * S],
        [0, L.collarY + 0.032 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('quill_brass_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.98, L.collarY - 0.004 * S],
        [L.rCollar * 1.32, L.collarY + 0.002 * S],
        [L.rCollar * 1.32, L.collarY + 0.018 * S],
        [L.rCollar * 0.98, L.collarY + 0.022 * S]
    ], 14));
    animGroup.add(makeMesh('quill_collar_ring', collarRingGeo, matMetal));
    collarRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`quill_collar_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(a) * L.rCollar * 1.28, L.collarY + 0.010 * S, Math.sin(a) * L.rCollar * 1.28);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const wrapPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 2.35;
        const r = L.rCollar * 1.18 + 0.005 * S;
        wrapPts.push([Math.cos(ang) * r, L.collarY - 0.022 * S + t * 0.022 * S, Math.sin(ang) * r]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 16, 6, { profile: 'strap', aspect: 0.48 });
    animGroup.add(markNamedPart(makeMesh('quill_ribbon_wrap', wrapGeo, matCloth)));
    wrapGeo.dispose();

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [-L.rCollar * 1.10, L.collarY - 0.006 * S, -0.018 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-30, 30], z: [-25, 25] }
    });
    const tasselRes = makeSkinnedTube('quill_tassel_ribbon', [
        [0, 0, 0],
        [-0.026 * S, -0.024 * S, -0.022 * S],
        [-0.048 * S, -0.056 * S, -0.036 * S],
        [-0.068 * S, -0.082 * S, -0.042 * S]
    ], [0.009 * S, 0.012 * S, 0.014 * S, 0.006 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
        profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, 1], tubularSeg: 12, radialSeg: 6
    });
    const tasselBeadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const tasselBead = makeMesh('quill_tassel_bead', tasselBeadGeo, matMetal);
    tasselBead.position.set(tasselRes.tipLocalPos[0], tasselRes.tipLocalPos[1], tasselRes.tipLocalPos[2]);
    tasselRes.tipBone.add(tasselBead);
    tasselBeadGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.012 * S, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y' }
    });
    const coreRawGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    coreRawGeo.scale(0.82, 1.32, 0.68);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRawGeo));
    corePivot.add(markNamedPart(makeMesh('core_wind_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const backMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.3));
    const backMedallion = makeMesh('core_back_medallion', backMedallionGeo, matMetal);
    backMedallion.position.set(0, L.collarY + 0.012 * S, -L.rCollar * 1.18);
    animGroup.add(backMedallion);
    backMedallionGeo.dispose();

    if (hasWindRings) {
        const ringConfigs = [
            { idx: 1, r: L.rRing1, y: L.ring1Y, rot: [0.22, 0, 0.14], rpm: 28, arcStart: 0.15, arcSpan: Math.PI * 1.62 },
            { idx: 2, r: L.rRing2, y: L.ring2Y, rot: [-0.20, 0, -0.16], rpm: -22, arcStart: Math.PI * 0.65, arcSpan: Math.PI * 1.54 }
        ];
        const moteRawGeo = new THREE.OctahedronGeometry(L.rMote, 0);
        moteRawGeo.scale(0.75, 1.35, 0.75);
        const moteGeo = makeFaceted(moteRawGeo);

        for (const cfg of ringConfigs) {
            const rPivot = mountPivotAtLocal(`ring_${cfg.idx}_pivot`, animGroup, [0, cfg.y, 0], {
                role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
            });
            const rOffset = makeOffsetGroup(rPivot, `ring_${cfg.idx}_offset`, { rot: cfg.rot });

            const arcPts = [];
            const arcRadii = [];
            const steps = 18;
            for (let k = 0; k <= steps; k++) {
                const u = k / steps;
                const ang = cfg.arcStart + u * cfg.arcSpan;
                const yWave = Math.sin(u * Math.PI * 2) * 0.012 * S;
                arcPts.push([Math.cos(ang) * cfg.r, yWave, Math.sin(ang) * cfg.r]);
                arcRadii.push(0.0025 * S + Math.sin(u * Math.PI) * 0.0055 * S);
            }
            const ringGeo = makeTaperedTube(arcPts, arcRadii, 20, 6, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] });
            const ringMesh = markNamedPart(makeMesh(`wind_halo_ring_${cfg.idx}`, ringGeo, matWindRing, false));
            ringMesh.userData.allowFloat = true;
            rOffset.add(ringMesh);
            ringGeo.dispose();

            for (const [mi, uPos] of [[1, 0.22], [2, 0.78]]) {
                const ang = cfg.arcStart + uPos * cfg.arcSpan;
                const mote = makeMesh(`wind_mote_${cfg.idx}_${mi}`, moteGeo, matCore, false);
                mote.position.set(Math.cos(ang) * (cfg.r + 0.014 * S), 0.016 * S * (mi === 1 ? 1 : -1), Math.sin(ang) * (cfg.r + 0.014 * S));
                mote.userData.allowFloat = true;
                rOffset.add(mote);
            }
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_double_jump_feather', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
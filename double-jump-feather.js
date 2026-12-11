// Asset: double_jump_feather | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (powerup_relic) | Rig: handheld_showcase | Vinyl Chibi Hero Standard

export const meta = {
    id: 'double_jump_feather',
    name: 'Double Jump Feather',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mobility_powerup'],
    sceneTags: ['feather', 'double_jump', 'powerup', 'pickup', 'wind', 'aerial', 'platformer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumeSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasWindRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gale Double-Jump', values: { rarity: 'epic', accentColor: '', plumeSpan: 1.0, hasWindRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Zephyr Plume', values: { rarity: 'rare', accentColor: '', plumeSpan: 0.82, hasWindRings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Phoenix Sky Relic', values: { rarity: 'legendary', accentColor: '', plumeSpan: 1.22, hasWindRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Updraft', values: { rarity: 'epic', accentColor: '#00E5FF', plumeSpan: 1.05, hasWindRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Solar Quill', values: { rarity: 'legendary', accentColor: '#FF3B6B', plumeSpan: 0.95, hasWindRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dash_wind_boots', 'golden_speed_star', 'floating_cloud_pad', 'shield_aura_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeFeatherGeo,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumeSpan = clamp(options.plumeSpan, 0.80, 1.25, 1.0);
    const hasWindRings = options.hasWindRings !== undefined ? Boolean(options.hasWindRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumeSpan, hasWindRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { plume: '#F4FAFF', tip: '#38BDF8', down: '#E6F2FA', metal: '#B8C4D0', stone: '#687484', core: '#00E5FF', wind: '#7DD3FC' },
        epic: { plume: '#FFF6E5', tip: '#2F81F7', down: '#F5EAD6', metal: '#D4A24C', stone: '#5E6674', core: '#00E5FF', wind: '#5CE1FF' },
        legendary: { plume: '#FFF3D6', tip: '#FF3B6B', down: '#FCE6C8', metal: '#E6B84C', stone: '#564E5C', core: '#FF9E2C', wind: '#FFB85C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const windHex = resolveHex(accentColor, pal.wind);

    const rMaxBody = Math.max(0.118 * S * plumeSpan, 0.125 * S);
    const L = strictLayout({
        S,
        plumeSpan,
        rBase: 0.124 * S,
        baseH: 0.048 * S,
        rCup: 0.036 * S,
        cupH: 0.056 * S,
        coreY: 0.088 * S,
        featherH: 0.42 * S * plumeSpan,
        vaneW: 0.168 * S * plumeSpan,
        vaneH: 0.355 * S * plumeSpan,
        wingletLen: 0.155 * S * plumeSpan,
        wingletW: 0.064 * S * plumeSpan,
        rMaxBody,
        rRing1: rMaxBody + 0.036 * S,
        rRing2: rMaxBody + 0.030 * S,
        ring1Y: 0.195 * S,
        ring2Y: 0.335 * S * (0.75 + 0.25 * plumeSpan),
        rMedallion: 0.026 * S
    });

    const matPlume = makeMat('mat_feather_plume', 'primary_surface', {
        color: pal.plume, roughness: 0.46, metalness: 0.03,
        aoMode: 'warm', microKind: 'cloth_fold', weathering: 'none'
    });
    const matTip = makeMat('mat_feather_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.36, metalness: 0.06,
        aoMode: 'warm', weathering: 'none'
    });
    const matDown = makeMat('mat_feather_down', 'cloth_accent', {
        color: pal.down, roughness: 0.88, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth', weathering: 'none'
    });
    const matMetal = makeMat('mat_feather_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matCore = makeMat('mat_feather_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWind = makeMat('mat_wind_ribbon', 'glass_clear', {
        color: windHex, roughness: 0.16, metalness: 0.08,
        aoAxis: 'radial_y',
        emissive: windHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: windHex, dayEmissiveIntensity: 0.28,
        nightEmissive: windHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_plinth_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#1E2A3A');
        grad.addColorStop(1, '#0F172A');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.095;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const dy of [-0.14, 0.12]) {
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.38, cy + r * (dy + 0.18));
            ctx.lineTo(cx, cy + r * (dy - 0.16));
            ctx.lineTo(cx + r * 0.38, cy + r * (dy + 0.18));
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const wHex = rHex(applied.accentColor, p.wind);
        if (matByName.mat_feather_plume) matByName.mat_feather_plume.color.set(p.plume);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.tip);
        if (matByName.mat_feather_down) matByName.mat_feather_down.color.set(p.down);
        if (matByName.mat_feather_brass) matByName.mat_feather_brass.color.set(p.metal);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_feather_core) {
            matByName.mat_feather_core.color.set(cHex);
            setDayEmissive(matByName.mat_feather_core, cHex, 0.38);
            setNightEmissive(matByName.mat_feather_core, cHex, 1.45);
        }
        if (matByName.mat_wind_ribbon) {
            matByName.mat_wind_ribbon.color.set(wHex);
            setDayEmissive(matByName.mat_wind_ribbon, wHex, 0.28);
            setNightEmissive(matByName.mat_wind_ribbon, wHex, 1.15);
        }
        if (matByName.mat_plinth_medallion_decal) {
            setDayEmissive(matByName.mat_plinth_medallion_decal, cHex, 0.15);
            setNightEmissive(matByName.mat_plinth_medallion_decal, cHex, 0.95);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase, L.baseH * 0.28],
        [L.rBase * 0.90, L.baseH * 0.78], [L.rBase * 0.76, L.baseH], [0, L.baseH]
    ], 18));
    const plinthMesh = markNamedPart(makeMesh('feather_base_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.72, L.baseH * 0.70], [L.rBase * 0.95, L.baseH * 0.70],
        [L.rBase * 0.98, L.baseH * 0.88], [L.rBase * 0.74, L.baseH * 1.06],
        [L.rBase * 0.62, L.baseH * 1.06], [L.rBase * 0.62, L.baseH * 0.86]
    ], 18));
    animGroup.add(makeMesh('feather_base_rim', plinthRimGeo, matMetal));
    plinthRimGeo.dispose();

    const claspPts = [[-0.016 * S, 0], [0.016 * S, 0], [0.011 * S, 0.022 * S], [0, 0.030 * S], [-0.011 * S, 0.022 * S]];
    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const clasp = makeMesh(`plinth_rim_clasp_${i + 1}`, claspGeo, matMetal);
        clasp.position.set(Math.sin(ang) * (L.rBase * 0.93), L.baseH * 0.36, Math.cos(ang) * (L.rBase * 0.93));
        clasp.rotation.y = ang;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.06, 0.008 * S],
        [L.rMedallion * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const medallionMesh = makeMesh('plinth_front_medallion', medallionGeo, matMetal);
    medallionMesh.position.set(0, L.baseH * 0.56, L.rBase * 0.93);
    medallionMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('plinth_updraft_decal', medallionMesh, matMedallionDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.010 * S], [L.rCup * 1.38, L.baseH - 0.010 * S],
        [L.rCup * 1.15, L.baseH + L.cupH * 0.28], [L.rCup * 0.82, L.baseH + L.cupH * 0.65],
        [L.rCup * 1.12, L.baseH + L.cupH], [L.rCup * 0.72, L.baseH + L.cupH],
        [L.rCup * 0.56, L.baseH + L.cupH * 0.35], [0, L.baseH + L.cupH * 0.35]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('feather_quill_cup', cupGeo, matMetal)));
    cupGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-180, 180], z: [-14, 14] },
        idleMotion: { bobAmpMeters: 0.022 * S, bobHz: 0.85, swayAmpDeg: 5, swayHz: 0.6 }
    });
    const featherPose = makeOffsetGroup(corePivot, 'feather_pose_offset', { rot: [0.05, 0, -0.11], pos: [0, 0, 0] });

    const rachisPts = [
        [0, -0.026 * S, 0],
        [0.004 * S, L.featherH * 0.22, 0.006 * S],
        [0.016 * S * plumeSpan, L.featherH * 0.52, 0.004 * S],
        [0.030 * S * plumeSpan, L.featherH * 0.80, -0.008 * S],
        [0.042 * S * plumeSpan, L.featherH, -0.020 * S]
    ];
    const rachisRadii = [0.015 * S, 0.014 * S, 0.011 * S, 0.007 * S, 0.0038 * S];
    const rachisGeo = makeTaperedTube(rachisPts, rachisRadii, 16, 10, { profile: 'round' });
    featherPose.add(markNamedPart(makeMesh('feather_rachis', rachisGeo, matPlume)));
    rachisGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.024 * S, -0.014 * S], [0.029 * S, 0.012 * S],
        [0.025 * S, 0.044 * S], [0.032 * S, 0.068 * S], [0.022 * S, 0.076 * S], [0, 0.076 * S]
    ], 16));
    featherPose.add(markNamedPart(makeMesh('feather_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const ferrRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.022 * S, 0], [0.033 * S, 0.005 * S], [0.033 * S, 0.013 * S], [0.022 * S, 0.018 * S]
    ], 16));
    for (const [tag, ry] of [['bot', 0.004 * S], ['top', 0.056 * S]]) {
        const ring = makeMesh(`feather_ferrule_ring_${tag}`, ferrRingGeo, matMetal);
        ring.position.y = ry;
        featherPose.add(ring);
    }
    ferrRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`feather_ferrule_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * 0.028 * S, 0.036 * S, Math.sin(a) * 0.028 * S);
        featherPose.add(stud);
    }
    studGeo.dispose();

    const chevPts = [
        [0, 0.026 * S], [0.024 * S, 0.004 * S], [0.018 * S, -0.018 * S],
        [0, -0.004 * S], [-0.018 * S, -0.018 * S], [-0.024 * S, 0.004 * S]
    ];
    const chevBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        const bezel = makeMesh(`feather_chevron_bezel_${sideTag}`, chevBezelGeo, matMetal);
        bezel.position.set(0.002 * S, 0.040 * S, zSgn * 0.027 * S);
        featherPose.add(bezel);
        const gem = makeMesh(`feather_core_gem_${sideTag}`, gemGeo, matCore, false);
        gem.position.set(0.002 * S, 0.044 * S, zSgn * 0.034 * S);
        gem.scale.set(0.85, 1.35, 0.65);
        featherPose.add(gem);
    }
    chevBezelGeo.dispose();
    gemGeo.dispose();

    for (const [sideTag, zOff] of [['front', 0.012 * S], ['back', -0.012 * S]]) {
        const veinPts = [
            [0.004 * S, 0.068 * S, zOff + 0.003 * S],
            [0.014 * S * plumeSpan, L.featherH * 0.44, zOff + 0.002 * S],
            [0.026 * S * plumeSpan, L.featherH * 0.72, zOff - 0.004 * S],
            [0.036 * S * plumeSpan, L.featherH * 0.90, zOff - 0.012 * S]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.0048 * S, 0.0042 * S, 0.0032 * S, 0.0018 * S], 12, 6, { profile: 'round' });
        featherPose.add(makeMesh(`feather_energy_vein_${sideTag}`, veinGeo, matCore, false));
        veinGeo.dispose();
    }

    const mainVaneGeo = makeFeatherGeo(L.vaneH, L.vaneW, 0.024 * S, {
        segL: 8, ringPts: 10, droop: -0.028 * S, curveX: 0.034 * S * plumeSpan,
        side: 'l', asymmetry: 0.28, tipSharpness: 0.68, style: 'plume_phoenix'
    });
    const mainVane = markNamedPart(makeMesh('feather_main_vane', mainVaneGeo, matPlume));
    mainVane.position.set(0.003 * S, 0.066 * S, 0);
    mainVane.rotation.x = -Math.PI * 0.5;
    featherPose.add(mainVane);
    mainVaneGeo.dispose();

    const tipCrestGeo = makeFeatherGeo(L.vaneH * 0.48, L.vaneW * 0.86, 0.030 * S, {
        segL: 6, ringPts: 8, droop: -0.018 * S, curveX: 0.020 * S * plumeSpan,
        side: 'l', asymmetry: 0.26, tipSharpness: 0.74, style: 'plume_phoenix'
    });
    const tipCrest = markNamedPart(makeMesh('feather_tip_crest', tipCrestGeo, matTip));
    tipCrest.position.set(0.020 * S * plumeSpan, 0.066 * S + L.vaneH * 0.54, -0.005 * S);
    tipCrest.rotation.x = -Math.PI * 0.5;
    featherPose.add(tipCrest);
    tipCrestGeo.dispose();

    for (const [sideTag, sgn, yOff] of [['l', 1, 0.058 * S], ['r', -1, 0.052 * S]]) {
        const wGeo = makeFeatherGeo(L.wingletLen, L.wingletW, 0.016 * S, {
            segL: 6, ringPts: 8, droop: -0.012 * S, curveX: sgn * 0.014 * S,
            side: sideTag, asymmetry: 0.25, tipSharpness: 0.65, style: 'avian_organic'
        });
        const wMesh = markNamedPart(makeMesh(`feather_winglet_${sideTag}`, wGeo, matTip));
        wMesh.position.set(sgn * 0.020 * S, yOff, -0.004 * S);
        wMesh.rotation.order = 'ZYX';
        wMesh.rotation.set(-Math.PI * 0.5, sgn * 0.16, -sgn * 0.48);
        featherPose.add(wMesh);
        wGeo.dispose();
    }

    for (const [sideTag, sgn, yFrac, zJitter] of [['l', 1, 0.56, 0.003], ['r', -1, 0.44, -0.003]]) {
        const tuftGeo = makeFeatherGeo(L.vaneH * 0.24, L.vaneW * 0.34, 0.015 * S, {
            segL: 5, ringPts: 6, droop: -0.008 * S, curveX: sgn * 0.010 * S,
            side: sideTag, asymmetry: 0.20, tipSharpness: 0.60, style: 'avian_organic'
        });
        const tuft = makeMesh(`feather_barb_tuft_${sideTag}`, tuftGeo, matPlume);
        tuft.position.set(0.012 * S * plumeSpan + sgn * 0.036 * S * plumeSpan, 0.066 * S + L.vaneH * yFrac, zJitter * S);
        tuft.rotation.order = 'ZYX';
        tuft.rotation.set(-Math.PI * 0.5, sgn * 0.10, -sgn * (0.28 + (rand() - 0.5) * 0.06));
        featherPose.add(tuft);
        tuftGeo.dispose();
    }

    const downGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.92, seed: 17 });
    const downPuff = makeMesh('feather_downy_puff', downGeo, matDown);
    downPuff.position.set(0.002 * S, 0.080 * S, 0);
    featherPose.add(downPuff);
    downGeo.dispose();

    if (hasWindRings) {
        const sparkPts = [[0, 0.022 * S], [0.015 * S, -0.004 * S], [0.006 * S, -0.002 * S], [0, 0.008 * S], [-0.006 * S, -0.002 * S], [-0.015 * S, -0.004 * S]];
        const sparkGeo = makeBeveledExtrude(sparkPts, 0.006 * S, 0.0018 * S, { bevelSegments: 1 });

        const ringSpecs = [
            { name: 'ring_1_pivot', y: L.ring1Y, r: L.rRing1, rpm: 22, tilt: [0.22, 0.2, -0.16], arcs: 2 },
            { name: 'ring_2_pivot', y: L.ring2Y, r: L.rRing2, rpm: -16, tilt: [-0.20, 1.1, 0.18], arcs: 2 }
        ];
        for (const [ri, spec] of ringSpecs.entries()) {
            const rPivot = mountPivotAtLocal(spec.name, animGroup, [0, spec.y, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                idleMotion: { spinRpm: spec.rpm, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
            });
            const rOff = makeOffsetGroup(rPivot, `${spec.name}_tilt_offset`, { rot: spec.tilt, pos: [0, 0, 0] });

            for (let a = 0; a < spec.arcs; a++) {
                const startAng = a * Math.PI + 0.18;
                const arcPts = [];
                const arcRadii = [];
                const steps = 12;
                for (let k = 0; k <= steps; k++) {
                    const u = k / steps;
                    const ang = startAng + u * (Math.PI * 0.74);
                    const yWave = Math.sin(u * Math.PI) * 0.014 * S;
                    arcPts.push([Math.cos(ang) * spec.r, yWave, Math.sin(ang) * spec.r]);
                    arcRadii.push((0.0022 + 0.0052 * Math.sin(u * Math.PI)) * S);
                }
                const arcGeo = makeTaperedTube(arcPts, arcRadii, 14, 6, { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0] });
                const arcMesh = makeMesh(`wind_ring_${ri + 1}_arc_${a + 1}`, arcGeo, matWind, false);
                arcMesh.userData.allowFloat = true;
                rOff.add(arcMesh);
                arcGeo.dispose();

                const sparkAng = startAng + Math.PI * 0.37;
                const spark = makeMesh(`wind_ring_${ri + 1}_chevron_${a + 1}`, sparkGeo, matCore, false);
                spark.position.set(Math.cos(sparkAng) * (spec.r + 0.008 * S), 0.022 * S, Math.sin(sparkAng) * (spec.r + 0.008 * S));
                spark.rotation.y = -sparkAng + Math.PI * 0.5;
                spark.userData.allowFloat = true;
                rOff.add(spark);
            }
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY + L.featherH * 0.42, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_feather_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
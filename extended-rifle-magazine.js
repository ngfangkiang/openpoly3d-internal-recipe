// Asset: extended_rifle_magazine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Curved tactical polymer mag with witness window & cartridges
export const meta = {
    id: 'extended_rifle_magazine',
    name: 'Extended Rifle Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_reload'],
    sceneTags: ['magazine', 'ammo', 'rifle', 'tactical', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_fde', options: ['tactical_fde', 'obsidian_ops', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capacityTier: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasRangerPull: { type: 'boolean', group: 'structure', default: true },
        hasMagCoupler: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'FDE 45-Rd Tactical',
            values: { colorway: 'tactical_fde', accentColor: '', capacityTier: 1.0, hasRangerPull: true, hasMagCoupler: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 30-Rd Ops',
            values: { colorway: 'obsidian_ops', accentColor: '', capacityTier: 0.75, hasRangerPull: false, hasMagCoupler: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Coupled 60-Rd',
            values: { colorway: 'tactical_fde', accentColor: '', capacityTier: 1.30, hasRangerPull: true, hasMagCoupler: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Ops Telemetry',
            values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', capacityTier: 1.05, hasRangerPull: true, hasMagCoupler: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Coupled Spec',
            values: { colorway: 'arctic_spec', accentColor: '#FF9E2C', capacityTier: 1.15, hasRangerPull: false, hasMagCoupler: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'stylized_assault_rifle', 'tactical_med_stim', 'combat_holo_optic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_fde', 'obsidian_ops', 'arctic_spec'], 'tactical_fde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capacityTier = clamp(options.capacityTier, 0.75, 1.30, 1.0);
    const hasRangerPull = options.hasRangerPull !== undefined ? Boolean(options.hasRangerPull) : true;
    const hasMagCoupler = options.hasMagCoupler !== undefined ? Boolean(options.hasMagCoupler) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, capacityTier, hasRangerPull, hasMagCoupler, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_fde: { polymer: '#A68860', rubber: '#32373E', steel: '#4A525D', coupler: '#5A636E', follower: '#FF6B2B', glow: '#00E5FF' },
        obsidian_ops: { polymer: '#39404A', rubber: '#22262C', steel: '#6C7684', coupler: '#47505C', follower: '#FF9E2C', glow: '#00E5FF' },
        arctic_spec: { polymer: '#D8E0E8', rubber: '#3A424D', steel: '#525C68', coupler: '#6F7B88', follower: '#FF5A36', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_fde;
    const glowHex = resolveHex(accentColor, pal.glow);
    const roundCountLabel = capacityTier >= 1.2 ? '60' : (capacityTier <= 0.82 ? '30' : '45');

    const L = strictLayout({
        S,
        capacityTier,
        baseH: 0.044 * S,
        baseW: 0.118 * S,
        baseD: 0.194 * S,
        bodyH: 0.365 * S * capacityTier,
        magHalfW: 0.045 * S,
        magHalfD: 0.076 * S,
        curveFwd: 0.056 * S * capacityTier,
        curveEndU: 0.76,
        winThickX: 0.018 * S,
        winH: 0.155 * S * capacityTier,
        winD: 0.058 * S,
        winBorder: 0.010 * S,
        winRecess: 0.007 * S,
        rCartridge: 0.0125 * S,
        cartridgeLen: 0.128 * S,
        rPin: 0.0065 * S
    });

    const matPolymer = makeMat('mat_mag_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.74, metalness: 0.04,
        microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_mag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mag_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCoupler = makeMat('mat_mag_coupler', 'metal_hardware', {
        color: pal.coupler, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_mag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_mag_copper', 'secondary_trim', {
        color: '#C87544', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matFollower = makeMat('mat_mag_follower', 'cloth_accent', {
        color: pal.follower, roughness: 0.44, metalness: 0.04
    });
    const matWindow = makeMat('mat_mag_window', 'glass_clear', {
        color: '#B8D8E8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_mag_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,248,235,0.85)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(255,248,235,0.92)';
        ctx.font = 'bold 126px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`EXT-${roundCountLabel}`, w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = 'rgba(255,174,56,0.95)';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('5.56 POLY-MAG', w * 0.5, h * 0.64, w - 64);
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 6; c++) {
                ctx.fillStyle = (r === 0 && c < 4) ? 'rgba(255,248,235,0.85)' : 'rgba(255,248,235,0.28)';
                ctx.fillRect(92 + c * 56, h * 0.77 + r * 28, 36, 16);
            }
        }
    }, { width: 512, height: 320, roughness: 0.52, metalness: 0.04, transparent: true });

    const matCounterUi = makeCanvasDecal('mat_mag_counter_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 170px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(roundCountLabel, w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 48px monospace';
        ctx.fillText('RD READY', w * 0.5, h * 0.80, w - 56);
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_fde;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.polymer);
        if (matByName.mat_mag_rubber) matByName.mat_mag_rubber.color.set(p.rubber);
        if (matByName.mat_mag_steel) matByName.mat_mag_steel.color.set(p.steel);
        if (matByName.mat_mag_coupler) matByName.mat_mag_coupler.color.set(p.coupler);
        if (matByName.mat_mag_follower) matByName.mat_mag_follower.color.set(p.follower);
        if (matByName.mat_mag_glow) {
            matByName.mat_mag_glow.color.set(g);
            setDayEmissive(matByName.mat_mag_glow, g, 0.32);
            setNightEmissive(matByName.mat_mag_glow, g, 1.45);
        }
        if (matByName.mat_mag_counter_ui) {
            setDayEmissive(matByName.mat_mag_counter_ui, g, 0.35);
            setNightEmissive(matByName.mat_mag_counter_ui, g, 1.25);
        }
    });

    const evalMagCurve = (u) => {
        const uc = Math.max(0, Math.min(1, u));
        const t = Math.max(0, 1 - uc / L.curveEndU);
        const y = L.baseH + uc * L.bodyH;
        const z = L.curveFwd * t * t;
        const dzdu = uc < L.curveEndU ? (-2 * L.curveFwd * t / L.curveEndU) : 0;
        const pitch = Math.atan2(dzdu, L.bodyH);
        return { y, z, pitch };
    };

    const magProfile = [
        [-L.magHalfW * 0.72, -L.magHalfD],
        [L.magHalfW * 0.72, -L.magHalfD],
        [L.magHalfW, -L.magHalfD * 0.72],
        [L.magHalfW, L.magHalfD * 0.70],
        [L.magHalfW * 0.68, L.magHalfD],
        [-L.magHalfW * 0.68, L.magHalfD],
        [-L.magHalfW, L.magHalfD * 0.70],
        [-L.magHalfW, -L.magHalfD * 0.72]
    ];

    const pathPts = [];
    const stations = [];
    const segCount = 12;
    for (let i = 0; i <= segCount; i++) {
        const u = i / segCount;
        const pt = evalMagCurve(u);
        pathPts.push([0, pt.y, pt.z]);
        const topSlim = u > 0.84 ? 1.0 - (u - 0.84) * 0.28 : 1.0;
        stations.push({ t: u, profile: magProfile, scaleX: topSlim, scaleY: 1.0 });
    }

    const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
        tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    const bodyMesh = markNamedPart(makeMesh('mag_body_housing', bodyGeo, matPolymer));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const baseShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH * 0.62, L.baseD, 0.011 * S, 2, 2.35, 0.94));
    const baseShoe = markNamedPart(makeMesh('mag_baseplate_shoe', baseShoeGeo, matRubber));
    baseShoe.position.set(0, L.baseH * 0.31, L.curveFwd);
    animGroup.add(baseShoe);
    baseShoeGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, L.baseH * 0.56, L.baseD * 0.91, 0.008 * S, 2, 2.30));
    const baseCollar = markNamedPart(makeMesh('mag_baseplate_collar', baseCollarGeo, matSteel));
    baseCollar.position.set(0, L.baseH * 0.80, L.curveFwd - 0.002 * S);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const lockPinGeo = makeLatheProfile([
        [0, 0], [L.rPin * 1.4, 0], [L.rPin * 1.4, 0.014 * S], [L.rPin * 1.0, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const lockPin = makeMesh('mag_floor_lock_pin', lockPinGeo, matBrass);
    lockPin.rotation.x = Math.PI * 0.5;
    lockPin.position.set(0, L.baseH * 0.48, L.curveFwd + L.baseD * 0.46);
    animGroup.add(lockPin);
    lockPinGeo.dispose();

    const spineFrontPts = [];
    const spineRearPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = 0.04 + (i / 10) * 0.88;
        const pt = evalMagCurve(u);
        spineFrontPts.push([0, pt.y, pt.z + L.magHalfD + 0.002 * S]);
        spineRearPts.push([0, pt.y, pt.z - L.magHalfD - 0.002 * S]);
    }
    const spineFrontGeo = makeTaperedTube(spineFrontPts, 0.009 * S, 14, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('mag_spine_front', spineFrontGeo, matRubber));
    spineFrontGeo.dispose();

    const spineRearGeo = makeTaperedTube(spineRearPts, 0.010 * S, 14, 6, { profile: 'd_trim', normalHint: [0, 0, -1] });
    animGroup.add(makeMesh('mag_spine_rear', spineRearGeo, matSteel));
    spineRearGeo.dispose();

    const ribFracs = [0.14, 0.27, 0.40, 0.53];
    for (let i = 0; i < ribFracs.length; i++) {
        const pt = evalMagCurve(ribFracs[i]);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magHalfW * 2.16, 0.015 * S, L.magHalfD * 2.10, 0.004 * S, 1, 2.3));
        const rib = makeMesh(`mag_waffle_rib_${i + 1}`, ribGeo, matPolymer);
        rib.position.set(0, pt.y, pt.z);
        rib.rotation.x = pt.pitch;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const stopPt = evalMagCurve(0.75);
    const overStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magHalfW * 2.24, 0.018 * S, L.magHalfD * 2.14, 0.005 * S, 1, 2.35));
    const overStop = markNamedPart(makeMesh('mag_overinsert_stop', overStopGeo, matRubber));
    overStop.position.set(0, stopPt.y, stopPt.z);
    overStop.rotation.x = stopPt.pitch;
    animGroup.add(overStop);
    overStopGeo.dispose();

    const catchGeo = makeRecessedPanel(0.016 * S, 0.036 * S, 0.042 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-x' });
    const catchPt = evalMagCurve(0.88);
    const catchSlot = makeMesh('mag_catch_recess', catchGeo, matSteel);
    catchSlot.position.set(-L.magHalfW - 0.003 * S, catchPt.y, catchPt.z + 0.010 * S);
    animGroup.add(catchSlot);
    catchGeo.dispose();

    const stencilPlateGeo = makeRoundedBox(0.010 * S, 0.068 * S, 0.112 * S, 0.003 * S, 1, 2.2);
    const stencilPlate = markNamedPart(makeMesh('mag_stencil_plate', stencilPlateGeo, matPolymer));
    stencilPlate.position.set(L.magHalfW + 0.001 * S, catchPt.y - 0.004 * S, 0);
    animGroup.add(stencilPlate);
    stencilPlateGeo.dispose();

    mountSurfaceDecal('decal_mag_stencil', stencilPlate, matStencil, [0.098 * S, 0.058 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const winPt = evalMagCurve(0.42);
    const winRoundGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCartridge * 0.88, -0.022 * S], [L.rCartridge * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const frameGeo = makeRecessedPanel(L.winThickX, L.winH, L.winD, L.winBorder, L.winRecess, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const frameMesh = markNamedPart(makeMesh(`mag_window_frame_${sideTag}`, frameGeo, matRubber));
        frameMesh.position.set(sgn * (L.magHalfW + L.winThickX * 0.5 - 0.005 * S), winPt.y, winPt.z + 0.004 * S);
        frameMesh.rotation.x = winPt.pitch;
        animGroup.add(frameMesh);
        frameGeo.dispose();

        const paneGeo = makeRoundedBox(0.003 * S, L.winH - L.winBorder * 1.9, L.winD - L.winBorder * 1.9, 0.001 * S, 1, 2.2);
        const paneMesh = makeMesh(`mag_window_glass_${sideTag}`, paneGeo, matWindow, false);
        paneMesh.position.set(sgn * (L.magHalfW + L.winThickX - 0.006 * S), winPt.y, winPt.z + 0.004 * S);
        paneMesh.rotation.x = winPt.pitch;
        animGroup.add(paneMesh);
        paneGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const dy = (-0.34 + r * 0.22) * (L.winH - L.winBorder * 2.2);
            const rMesh = makeMesh(`mag_window_round_${sideTag}_${r + 1}`, winRoundGeo, r === 0 ? matFollower : matBrass);
            rMesh.rotation.x = Math.PI * 0.5 + winPt.pitch;
            rMesh.position.set(
                sgn * (L.magHalfW + L.winThickX - L.winRecess - 0.004 * S),
                winPt.y + dy * Math.cos(winPt.pitch),
                winPt.z + 0.004 * S + dy * Math.sin(winPt.pitch)
            );
            animGroup.add(rMesh);
        }
    }
    winRoundGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, winPt.y + L.winH * 0.5 + 0.012 * S, winPt.z + 0.004 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 0] }
    });
    const tritGeo = makeRoundedBox(L.magHalfW * 2.18, 0.011 * S, 0.024 * S, 0.003 * S, 1, 2.2);
    const tritBar = markNamedPart(makeMesh('mag_tritium_indicator', tritGeo, matGlow, false));
    tritBar.rotation.x = winPt.pitch;
    corePivot.add(tritBar);
    tritGeo.dispose();

    const topY = L.baseH + L.bodyH;
    const feedCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magHalfW * 1.98, 0.028 * S, L.magHalfD * 2.02, 0.006 * S, 2, 2.3));
    const feedCollar = markNamedPart(makeMesh('mag_feed_collar', feedCollarGeo, matSteel));
    feedCollar.position.set(0, topY + 0.008 * S, 0);
    animGroup.add(feedCollar);
    feedCollarGeo.dispose();

    const lipPts = [
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S],
        [0.011 * S, 0.036 * S], [-0.006 * S, 0.032 * S], [0, 0.016 * S]
    ];
    for (const sgn of [-1, 1]) {
        const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipPts, L.magHalfD * 1.68, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
        const lip = markNamedPart(makeMesh(`mag_feed_lip_${sgn > 0 ? 'l' : 'r'}`, lipGeo, matSteel));
        lip.scale.set(sgn > 0 ? 1 : -1, 1, 1);
        lip.position.set(sgn * (L.magHalfW * 0.62), topY + 0.014 * S, -0.004 * S);
        animGroup.add(lip);
        lipGeo.dispose();
    }

    const followerGeo = makeRoundedBox(L.magHalfW * 1.32, 0.020 * S, L.magHalfD * 1.56, 0.005 * S, 1, 2.2);
    const follower = markNamedPart(makeMesh('mag_follower_top', followerGeo, matFollower));
    follower.position.set(0, topY + 0.016 * S, 0);
    animGroup.add(follower);
    followerGeo.dispose();

    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCartridge * 0.96, 0], [L.rCartridge * 0.96, 0.008 * S],
        [L.rCartridge * 0.80, 0.010 * S], [L.rCartridge * 0.80, 0.015 * S],
        [L.rCartridge, 0.018 * S], [L.rCartridge * 0.92, L.cartridgeLen * 0.56],
        [L.rCartridge * 0.62, L.cartridgeLen * 0.68], [L.rCartridge * 0.60, L.cartridgeLen * 0.76],
        [0, L.cartridgeLen * 0.76]
    ], 14));
    const topCase = markNamedPart(makeMesh('mag_top_round_case', caseGeo, matBrass));
    topCase.rotation.x = Math.PI * 0.5;
    topCase.position.set(0.004 * S, topY + 0.036 * S, -L.cartridgeLen * 0.44);
    animGroup.add(topCase);
    caseGeo.dispose();

    const bulletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cartridgeLen * 0.74], [L.rCartridge * 0.58, L.cartridgeLen * 0.74],
        [L.rCartridge * 0.52, L.cartridgeLen * 0.88], [L.rCartridge * 0.24, L.cartridgeLen * 0.97],
        [0, L.cartridgeLen]
    ], 14));
    const topBullet = markNamedPart(makeMesh('mag_top_round_bullet', bulletGeo, matCopper));
    topBullet.rotation.x = Math.PI * 0.5;
    topBullet.position.set(0.004 * S, topY + 0.036 * S, -L.cartridgeLen * 0.44);
    animGroup.add(topBullet);
    bulletGeo.dispose();

    if (hasRangerPull) {
        const pullCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.06, 0.022 * S, L.baseD * 0.88, 0.006 * S, 2, 2.3));
        const pullCollar = markNamedPart(makeMesh('mag_ranger_collar', pullCollarGeo, matRubber));
        pullCollar.position.set(0, L.baseH * 0.55, L.curveFwd);
        animGroup.add(pullCollar);
        pullCollarGeo.dispose();

        const loopPts = [
            [0, L.baseH * 0.48, L.curveFwd + L.baseD * 0.40],
            [0, L.baseH * 0.52, L.curveFwd + L.baseD * 0.62],
            [0, L.baseH * 0.24, L.curveFwd + L.baseD * 0.68],
            [0, L.baseH * 0.14, L.curveFwd + L.baseD * 0.42]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh('mag_ranger_pull_loop', loopGeo, matRubber)));
        loopGeo.dispose();

        const rPinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.012 * S, 8);
        for (const sgn of [-1, 1]) {
            const pin = makeMesh(`mag_ranger_pin_${sgn > 0 ? 'l' : 'r'}`, rPinGeo, matSteel);
            pin.rotation.z = Math.PI * 0.5;
            pin.position.set(sgn * (L.baseW * 0.52), L.baseH * 0.55, L.curveFwd + 0.025 * S);
            animGroup.add(pin);
        }
        rPinGeo.dispose();
    }

    if (hasMagCoupler) {
        const cPt = evalMagCurve(0.62);
        const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magHalfW * 2.52, 0.064 * S, L.magHalfD * 2.24, 0.008 * S, 2, 2.35));
        const coupler = markNamedPart(makeMesh('mag_coupler_clamp', couplerGeo, matCoupler));
        coupler.position.set(0, cPt.y, cPt.z);
        coupler.rotation.x = cPt.pitch;
        animGroup.add(coupler);
        couplerGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
        for (const dz of [-0.044 * S, 0.044 * S]) {
            const bolt = makeMesh(`mag_coupler_bolt_${dz > 0 ? 'fwd' : 'rear'}`, boltGeo, matSteel);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(-L.magHalfW * 1.28, cPt.y, cPt.z + dz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const counterGeo = makeRecessedPanel(0.022 * S, 0.056 * S, 0.088 * S, 0.007 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' });
        const counterBox = markNamedPart(makeMesh('mag_counter_module', counterGeo, matSteel));
        counterBox.position.set(L.magHalfW * 1.24 + 0.008 * S, cPt.y, cPt.z);
        counterBox.rotation.x = cPt.pitch;
        animGroup.add(counterBox);
        counterGeo.dispose();

        mountSurfaceDecal('decal_mag_counter', counterBox, matCounterUi, [0.068 * S, 0.038 * S], {
            face: '+x', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.003
        });
    }

    addSocket('pickup_center', animGroup, [0, L.baseH + L.bodyH * 0.45, L.curveFwd * 0.35], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_extended_mag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
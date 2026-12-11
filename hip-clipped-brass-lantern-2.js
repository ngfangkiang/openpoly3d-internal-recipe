// Asset: hip_clipped_brass_lantern | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'hip_clipped_brass_lantern',
    name: 'Hip-Clipped Brass Lantern',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hip', 'hinged_door', 'pendulum_sway', 'light_source'],
    sceneTags: ['lantern', 'brass', 'wearable', 'hip_clip', 'steampunk', 'explorer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'aged_verdigris', 'dark_iron'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.3, step: 0.1 },
        cageStyle: { type: 'select', group: 'structure', default: 'ribbed_guard', options: ['ribbed_guard', 'storm_hood', 'open_frame'] },
        hasSideCharm: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Burnished Explorer', values: { colorway: 'burnished_brass', fitClearance: 1.0, cageStyle: 'ribbed_guard', hasSideCharm: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Frame', values: { colorway: 'burnished_brass', fitClearance: 0.9, cageStyle: 'open_frame', hasSideCharm: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Verdigris Storm Hood', values: { colorway: 'aged_verdigris', fitClearance: 1.2, cageStyle: 'storm_hood', hasSideCharm: true, openAmount: 0.4, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Service Open', values: { colorway: 'burnished_brass', fitClearance: 1.1, cageStyle: 'ribbed_guard', hasSideCharm: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Iron Storm Guard', values: { colorway: 'dark_iron', fitClearance: 1.0, cageStyle: 'storm_hood', hasSideCharm: false, openAmount: 0.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['explorer_leather_belt_pouch', 'brass_pocket_compass', 'miner_flip_goggles', 'alchemist_hip_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCogPoints, makeCurvedPatch, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_brass', 'aged_verdigris', 'dark_iron'], 'burnished_brass');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.3, 1.0);
    const cageStyle = pick(options.cageStyle, ['ribbed_guard', 'storm_hood', 'open_frame'], 'ribbed_guard');
    const hasSideCharm = options.hasSideCharm !== undefined ? Boolean(options.hasSideCharm) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, cageStyle, hasSideCharm, openAmount, nightMode, scale: S });

    const PALETTES = {
        burnished_brass: { brass: '#D4A24C', darkMetal: '#3E444D', leather: '#5A3A22', flame: '#FF9E2C', accent: '#C87832' },
        aged_verdigris: { brass: '#9C8C56', darkMetal: '#3E6B63', leather: '#4B3524', flame: '#FFB347', accent: '#5D9B8B' },
        dark_iron: { brass: '#B68A45', darkMetal: '#2F343C', leather: '#3B281B', flame: '#FF8A2B', accent: '#6B7482' }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const rTank = 0.056 * S;
    const rFrame = 0.052 * S;
    const rGlass = 0.041 * S;
    const rCrown = 0.044 * S;
    const rCharm = 0.018 * S;
    const standoffZ = Math.max(0.012 * S, (clr.strapClearance || 0.016) * S * fitClearance);
    const swayPivotZ = Math.max(rTank + 0.012 * S, standoffZ + 0.054 * S + (fitClearance - 1.0) * 0.028 * S);

    const L = strictLayout({
        S,
        rTank,
        rFrame,
        rGlass,
        rCrown,
        rCharm,
        standoffZ,
        swayPivotY: -0.064 * S,
        swayPivotZ,
        chamberTopY: -0.084 * S,
        chamberBotY: -0.184 * S,
        chamberMidY: -0.134 * S,
        tankTopY: -0.196 * S,
        tankBotY: -0.244 * S
    });

    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.22, weathering: 'subtle'
    });
    const matDarkMetal = makeMat('mat_lantern_dark', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80,
        microTexture: true, microKind: 'metal', normalScale: 0.30, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_belt_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'leather', normalScale: 0.45
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: pal.flame, roughness: 0.14, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matMakerPlate = makeCanvasDecal('decal_maker_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2B2318';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5D487';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLARIS MK-IV', w * 0.5, h * 0.38, w - 36);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('NO. 042 · BRASS', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.44 });

    const matCompassDial = makeCanvasDecal('decal_compass_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F6EDD9';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4F26';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.92), cy + Math.sin(a) * (r * 0.92));
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx - r * 0.14, cy);
        ctx.lineTo(cx + r * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.12, cy);
        ctx.lineTo(cx + r * 0.12, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_lantern_dark) matByName.mat_lantern_dark.color.set(p.darkMetal);
        if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_lantern_flame, p.flame, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, p.flame, 1.75);
        }
    });

    // 1. Stationary Hip Belt Loop & Forged Brass Clip (mounted on animGroup, rear at z = 0)
    const beltStrap = markNamedPart(makeMesh('belt_loop_strap', makeRoundedBox(0.044 * S, 0.080 * S, 0.014 * S, 0.004 * S, 2, 2.4), matLeather));
    beltStrap.position.set(0, 0.004 * S, 0.007 * S);
    const beltKeeper = makeMesh('belt_loop_keeper', makeRoundedBox(0.050 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.4), matLeather);
    beltKeeper.position.set(0, -0.016 * S, 0.010 * S);
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, lodSeg(10, 6), lodSeg(8, 6));
    const beltRivetTop = makeMesh('belt_rivet_top', rivetGeo, matBrass);
    beltRivetTop.position.set(0, 0.026 * S, 0.014 * S);
    const beltRivetBot = makeMesh('belt_rivet_bot', rivetGeo, matBrass);
    beltRivetBot.position.set(0, -0.024 * S, 0.014 * S);
    animGroup.add(beltStrap, beltKeeper, beltRivetTop, beltRivetBot);

    const clipSpine = markNamedPart(makeMesh('clip_spine', makeTaperedTube([
        [0, 0.024 * S, 0.008 * S],
        [0, 0.020 * S, L.swayPivotZ * 0.58],
        [0, -0.014 * S, L.swayPivotZ * 0.94],
        [0, -0.044 * S, L.swayPivotZ]
    ], [0.0085 * S, 0.0078 * S, 0.0074 * S, 0.0085 * S], lodSeg(16, 10), lodSeg(8, 6), {
        profile: 'rect', aspect: 1.45, normalHint: [1, 0, 0]
    }), matBrass));
    animGroup.add(clipSpine);

    const clipGatePivot = markNamedPart(mountPivotAtLocal('clip_gate_pivot', animGroup, [0, -0.034 * S, L.swayPivotZ * 0.72], {
        role: 'clip_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 0] }
    }));
    const clipGateBar = makeMesh('clip_gate_bar', makeTaperedTube([
        [0, 0, 0],
        [0, 0.026 * S, -L.swayPivotZ * 0.24],
        [0, 0.052 * S, -L.swayPivotZ * 0.34]
    ], [0.0052 * S, 0.0046 * S, 0.0046 * S], lodSeg(10, 6), lodSeg(8, 6)), matDarkMetal);
    const clipGateThumb = makeMesh('clip_gate_thumb', makeRoundedBox(0.014 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.3), matBrass);
    clipGateThumb.position.set(0, 0.026 * S, -L.swayPivotZ * 0.24 + 0.006 * S);
    clipGatePivot.add(clipGateBar, clipGateThumb);

    const swivelBoss = makeMesh('clip_swivel_boss', makeLatheProfile([
        [0, -0.012 * S], [0.009 * S, -0.012 * S], [0.012 * S, -0.006 * S],
        [0.012 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(16, 10)), matDarkMetal);
    swivelBoss.position.set(0, -0.048 * S, L.swayPivotZ);
    const shackleRing = makeMesh('bail_shackle_ring', new THREE.TorusGeometry(0.012 * S, 0.0036 * S, lodSeg(8, 6), lodSeg(18, 12)), matBrass);
    shackleRing.position.set(0, -0.059 * S, L.swayPivotZ);
    shackleRing.rotation.y = Math.PI * 0.5;
    animGroup.add(swivelBoss, shackleRing);

    // 2. Pendulum Lantern Assembly (swings outward from hip, clamped -4 deg to avoid hip clipping)
    const lanternSwayPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pendulum_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 28], z: [-22, 22] }
    }));

    const bailArch = markNamedPart(makeMesh('lantern_bail_arch', makeTaperedTube([
        [-L.rCrown * 0.88, -0.048 * S, 0],
        [-L.rCrown * 0.80, -0.016 * S, 0],
        [-L.rCrown * 0.34, 0.002 * S, 0],
        [0, 0.006 * S, 0],
        [L.rCrown * 0.34, 0.002 * S, 0],
        [L.rCrown * 0.80, -0.016 * S, 0],
        [L.rCrown * 0.88, -0.048 * S, 0]
    ], 0.0042 * S, lodSeg(20, 12), lodSeg(8, 6)), matBrass));
    lanternSwayPivot.add(bailArch);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const lug = makeMesh(`crown_lug_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.0035 * S, 2, 2.4), matBrass);
        lug.position.set(sgn * L.rCrown * 0.86, -0.050 * S, 0);
        lanternSwayPivot.add(lug);
    }

    // 3. Tiered Ventilated Chimney Crown
    const chimneyDome = markNamedPart(makeMesh('chimney_cap_dome', makeLatheProfile([
        [0, -0.072 * S],
        [L.rFrame * 0.98, -0.072 * S],
        [L.rFrame * 1.04, -0.066 * S],
        [L.rCrown * 0.92, -0.056 * S],
        [L.rCrown * 0.72, -0.044 * S],
        [L.rCrown * 0.62, -0.030 * S],
        [L.rCrown * 0.36, -0.022 * S],
        [0, -0.020 * S]
    ], lodSeg(24, 14)), matBrass));
    const chimneyFinial = makeMesh('chimney_finial_nut', makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.012 * S, 6)), matDarkMetal);
    chimneyFinial.position.set(0, -0.018 * S, 0);
    const chimneyVentCollar = makeMesh('chimney_vent_collar', makeLatheProfile([
        [0, -0.058 * S], [L.rCrown * 0.78, -0.058 * S], [L.rCrown * 0.82, -0.046 * S],
        [L.rCrown * 0.74, -0.042 * S], [0, -0.042 * S]
    ], lodSeg(20, 12)), matDarkMetal);
    lanternSwayPivot.add(chimneyDome, chimneyFinial, chimneyVentCollar);

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const slat = makeMesh(`chimney_vent_slat_${i + 1}`, makeRoundedBox(0.006 * S, 0.016 * S, 0.010 * S, 0.0018 * S, 2, 2.2), matBrass);
        slat.position.set(Math.sin(ang) * L.rCrown * 0.78, -0.050 * S, Math.cos(ang) * L.rCrown * 0.78);
        slat.rotation.y = ang;
        lanternSwayPivot.add(slat);
    }

    // 4. Upper & Lower Brass Frame Rings + 4 Primary Pillars
    const frameRingTop = markNamedPart(makeMesh('frame_ring_top', makeLatheProfile([
        [0, -0.088 * S], [L.rFrame * 0.96, -0.088 * S], [L.rFrame * 1.04, -0.082 * S],
        [L.rFrame * 1.04, -0.074 * S], [L.rFrame * 0.96, -0.070 * S], [0, -0.070 * S]
    ], lodSeg(24, 14)), matBrass));
    const frameRingBot = markNamedPart(makeMesh('frame_ring_bot', makeLatheProfile([
        [0, -0.200 * S], [L.rFrame * 1.02, -0.200 * S], [L.rFrame * 1.06, -0.194 * S],
        [L.rFrame * 1.06, -0.186 * S], [L.rFrame * 0.98, -0.182 * S], [0, -0.182 * S]
    ], lodSeg(24, 14)), matBrass));
    lanternSwayPivot.add(frameRingTop, frameRingBot);

    const pillarAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < pillarAngles.length; i++) {
        const a = pillarAngles[i];
        const px = Math.sin(a) * L.rFrame * 0.92;
        const pz = Math.cos(a) * L.rFrame * 0.92;
        makeStrutBetween(`frame_pillar_${i + 1}`, [px, -0.078 * S, pz], [px, -0.192 * S, pz], [0.0052 * S, 0.0058 * S], matBrass, {
            embed: 0.006 * S, radialSeg: lodSeg(8, 6), parent: lanternSwayPivot
        });
    }

    // 5. Glass Globe, Oil Burner, Wick Cog & Localized Emissive Flame Core
    const glassGlobe = markNamedPart(makeMesh('glass_globe', makeLatheProfile([
        [0, -0.186 * S],
        [L.rGlass * 0.84, -0.186 * S],
        [L.rGlass * 0.96, -0.164 * S],
        [L.rGlass * 1.04, -0.134 * S],
        [L.rGlass * 0.96, -0.104 * S],
        [L.rGlass * 0.84, -0.082 * S],
        [0, -0.082 * S]
    ], lodSeg(24, 14)), matGlass, false));
    lanternSwayPivot.add(glassGlobe);

    const burnerDome = makeMesh('burner_dome', makeLatheProfile([
        [0, -0.186 * S], [0.024 * S, -0.186 * S], [0.022 * S, -0.172 * S],
        [0.013 * S, -0.164 * S], [0, -0.164 * S]
    ], lodSeg(16, 10)), matBrass);
    const wickCollar = makeMesh('wick_collar', makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.002 * S, 2, 2.2), matDarkMetal);
    wickCollar.position.set(0, -0.160 * S, 0);
    lanternSwayPivot.add(burnerDome, wickCollar);

    makeStrutBetween('wick_adjust_shaft', [-0.012 * S, -0.174 * S, 0], [-L.rFrame - 0.014 * S, -0.174 * S, 0], 0.0032 * S, matBrass, {
        embed: 0.004 * S, radialSeg: 6, parent: lanternSwayPivot
    });
    const wickWheel = markNamedPart(makeMesh('wick_thumb_wheel', makeBeveledExtrude(
        makeCogPoints(12, 0.012 * S, 0.0088 * S, 0.5), 0.004 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 }
    ), matBrass));
    wickWheel.position.set(-L.rFrame - 0.015 * S, -0.174 * S, 0);
    lanternSwayPivot.add(wickWheel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternSwayPivot, [0, -0.144 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.003, bobHz: 1.5 }
    }));
    const flameCore = markNamedPart(makeMesh('flame_core_mesh', makeLatheProfile([
        [0, -0.012 * S], [0.007 * S, -0.008 * S], [0.011 * S, 0.002 * S],
        [0.008 * S, 0.014 * S], [0.003 * S, 0.024 * S], [0, 0.028 * S]
    ], lodSeg(14, 10)), matFlame, false));
    corePivot.add(flameCore);

    // 6. Hinged Front Service Door & Bullseye Magnifying Lens (door_pivot -> door_open_offset)
    const doorHingeX = L.rFrame * 0.65;
    const doorHingeZ = L.rFrame * 0.65;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_pivot', lanternSwayPivot, [doorHingeX, L.chamberMidY, doorHingeZ], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOpenOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorHingeBarrel = makeMesh('door_hinge_barrel', makeLatheProfile([
        [0, -0.036 * S], [0.0075 * S, -0.036 * S], [0.0075 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(10, 8)), matDarkMetal);
    doorOpenOffset.add(doorHingeBarrel);

    const doorCenterX = -doorHingeX;
    const doorCenterZ = L.rFrame * 1.02 - doorHingeZ;
    const doorFrameRing = markNamedPart(makeMesh('door_frame_ring', new THREE.TorusGeometry(0.028 * S, 0.0052 * S, lodSeg(10, 6), lodSeg(20, 12)), matBrass));
    doorFrameRing.position.set(doorCenterX, 0, doorCenterZ);
    const doorBullseye = makeMesh('door_bullseye_glass', makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.023 * S, 0.005 * S], [0.014 * S, 0.009 * S], [0, 0.011 * S]
    ], lodSeg(18, 12)), matGlass, false);
    doorBullseye.position.set(doorCenterX, 0, doorCenterZ - 0.002 * S);
    doorBullseye.rotation.x = Math.PI * 0.5;

    makeStrutBetween('door_arm_top', [0, 0.022 * S, 0], [doorCenterX + 0.022 * S, 0.016 * S, doorCenterZ], 0.0042 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: doorOpenOffset });
    makeStrutBetween('door_arm_bot', [0, -0.022 * S, 0], [doorCenterX + 0.022 * S, -0.016 * S, doorCenterZ], 0.0042 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: doorOpenOffset });

    const doorLatch = makeMesh('door_latch_knob', makeRoundedBox(0.012 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.3), matDarkMetal);
    doorLatch.position.set(doorCenterX - 0.030 * S, 0, doorCenterZ - 0.004 * S);
    doorOpenOffset.add(doorFrameRing, doorBullseye, doorLatch);

    // 7. Structure Knob: Cage Variants (adds/removes meshes cleanly)
    if (cageStyle === 'ribbed_guard') {
        for (const [idx, yPos] of [-0.112 * S, -0.156 * S].entries()) {
            const hoop = makeMesh(`guard_hoop_${idx + 1}`, new THREE.TorusGeometry(L.rFrame * 0.94, 0.0032 * S, lodSeg(8, 6), lodSeg(24, 14)), matDarkMetal);
            hoop.position.set(0, yPos, 0);
            hoop.rotation.x = Math.PI * 0.5;
            lanternSwayPivot.add(hoop);
        }
        const backAngles = [Math.PI * 0.75, Math.PI, Math.PI * 1.25];
        for (let i = 0; i < backAngles.length; i++) {
            const a = backAngles[i];
            const bx = Math.sin(a) * L.rFrame * 0.95;
            const bz = Math.cos(a) * L.rFrame * 0.95;
            makeStrutBetween(`guard_back_bar_${i + 1}`, [bx, -0.084 * S, bz], [bx, -0.184 * S, bz], 0.0032 * S, matDarkMetal, {
                embed: 0.005 * S, radialSeg: 6, parent: lanternSwayPivot
            });
        }
    } else if (cageStyle === 'storm_hood') {
        const stormShield = markNamedPart(makeMesh('storm_hood_shell', makeCurvedPatch(0.115 * S, 0.098 * S, 0.007 * S, 0.044 * S, 0.004 * S, { segX: 12, segY: 6 }), matDarkMetal));
        stormShield.position.set(0, L.chamberMidY, -L.rFrame * 0.96);
        stormShield.rotation.y = Math.PI;
        lanternSwayPivot.add(stormShield);

        for (const [idx, yPos] of [-0.100 * S, -0.168 * S].entries()) {
            const strap = makeMesh(`storm_hood_band_${idx + 1}`, makeCurvedPatch(0.120 * S, 0.012 * S, 0.006 * S, 0.046 * S, 0, { segX: 12, segY: 2 }), matBrass);
            strap.position.set(0, yPos, -L.rFrame * 1.00);
            strap.rotation.y = Math.PI;
            lanternSwayPivot.add(strap);
        }
        const hoodVisor = makeMesh('storm_hood_visor', makeRoundedBox(0.088 * S, 0.012 * S, 0.028 * S, 0.0035 * S, 2, 2.3), matBrass);
        hoodVisor.position.set(0, -0.086 * S, L.rFrame * 0.92);
        hoodVisor.rotation.x = 0.28;
        lanternSwayPivot.add(hoodVisor);
    }

    // 8. Weighted Brass Oil Reservoir Base, Filler Cap, Bumper Foot & Maker Plate Decal
    const fuelTank = markNamedPart(makeMesh('fuel_tank_body', makeLatheProfile([
        [0, L.tankBotY],
        [L.rTank * 0.92, L.tankBotY],
        [L.rTank * 1.02, -0.236 * S],
        [L.rTank * 1.02, -0.208 * S],
        [L.rTank * 0.96, L.tankTopY],
        [0, L.tankTopY]
    ], lodSeg(24, 14)), matBrass));
    const baseBumper = makeMesh('base_bumper_ring', makeLatheProfile([
        [0, -0.252 * S], [L.rTank * 0.88, -0.252 * S], [L.rTank * 0.96, -0.246 * S],
        [L.rTank * 0.96, -0.238 * S], [0, -0.238 * S]
    ], lodSeg(24, 14)), matDarkMetal);
    lanternSwayPivot.add(fuelTank, baseBumper);

    const fillerSpout = makeMesh('fuel_filler_spout', makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.008 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(12, 8)), matBrass);
    fillerSpout.position.set(L.rTank * 0.86, -0.214 * S, 0.014 * S);
    fillerSpout.rotation.z = -0.95;
    const fillerCap = makeMesh('fuel_filler_cap', makeFaceted(new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 6)), matDarkMetal);
    fillerCap.position.set(L.rTank * 0.98, -0.207 * S, 0.014 * S);
    fillerCap.rotation.z = -0.95;
    lanternSwayPivot.add(fillerSpout, fillerCap);

    mountSurfaceDecal('tank_maker_plate', fuelTank, matMakerPlate, [0.044 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lanternSwayPivot
    });

    // 9. Structure Knob: Asymmetric Side Compass Charm (adds/removes meshes cleanly)
    if (hasSideCharm) {
        const charmGroup = makeGroup('side_compass_charm');
        charmGroup.position.set(-L.rFrame * 1.02, -0.090 * S, 0.008 * S);
        lanternSwayPivot.add(charmGroup);

        const charmLoop = makeMesh('charm_d_ring', new THREE.TorusGeometry(0.008 * S, 0.0024 * S, 6, 12), matBrass);
        charmLoop.rotation.y = Math.PI * 0.5;
        const charmCord = makeMesh('charm_leather_cord', makeTaperedTube([
            [0, -0.004 * S, 0],
            [-0.006 * S, -0.022 * S, 0.002 * S],
            [-0.008 * S, -0.042 * S, 0.004 * S]
        ], 0.0026 * S, 8, 6), matLeather);
        const charmBezel = markNamedPart(makeMesh('charm_compass_bezel', makeLatheProfile([
            [0, -0.005 * S], [L.rCharm, -0.005 * S], [L.rCharm * 1.06, 0],
            [L.rCharm, 0.005 * S], [0, 0.005 * S]
        ], lodSeg(18, 12)), matBrass));
        charmBezel.position.set(-0.008 * S, -0.056 * S, 0.004 * S);
        charmBezel.rotation.x = Math.PI * 0.5;
        charmGroup.add(charmLoop, charmCord, charmBezel);

        mountSurfaceDecal('charm_compass_dial', charmBezel, matCompassDial, [L.rCharm * 1.65, L.rCharm * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: charmGroup
        });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('vfx_flame', corePivot, [0, 0.010 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_belt_clip', type: 'box', parentNode: animGroup,
        center: [0, -0.012 * S, L.swayPivotZ * 0.5],
        halfExtents: [0.026 * S, 0.046 * S, L.swayPivotZ * 0.55],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lantern_body', type: 'capsule', parentNode: lanternSwayPivot,
        center: [0, -0.136 * S, 0],
        radius: L.rTank * 1.06,
        height: 0.236 * S,
        axis: 'y',
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
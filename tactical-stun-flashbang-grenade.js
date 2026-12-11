// Asset: tactical_stun_flashbang_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-stage precision tactical stun flashbang grenade (+Z flight axis, zeroed spin/core/lever/pin pivots)
export const meta = {
    id: 'tactical_stun_flashbang_grenade',
    name: 'Tactical Stun Flashbang Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'hinged_lever'],
    sceneTags: ['projectile', 'grenade', 'flashbang', 'stun', 'tactical', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'swat_obsidian', 'training_blue', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.62, step: 0.02 },
        ventColumns: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'M84 Stun Flashbang', values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.48, ventColumns: 6, hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher Mini', values: { colorway: 'swat_obsidian', accentColor: '', bodyLength: 0.40, ventColumns: 4, hasSafetyCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Stun Canister', values: { colorway: 'desert_tan', accentColor: '', bodyLength: 0.62, ventColumns: 8, hasSafetyCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Strobe Active', values: { colorway: 'swat_obsidian', accentColor: '#00E5FF', bodyLength: 0.50, ventColumns: 6, hasSafetyCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Inert Training Flashbang', values: { colorway: 'training_blue', accentColor: '#FF9E2C', bodyLength: 0.46, ventColumns: 8, hasSafetyCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_smoke_canister_grenade', 'tactical_frag_grenade', 'swat_breacher_trooper', 'tactical_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeRoundedBox,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'swat_obsidian', 'training_blue', 'desert_tan'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.40, 0.62, 0.48);
    const ventColumns = clampInt(options.ventColumns, 4, 8, 6);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, ventColumns, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#495842', trim: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262B32', glow: '#00E5FF', stripe: '#F4C430' },
        swat_obsidian: { body: '#343B46', trim: '#22272F', steel: '#C2CDD8', brass: '#D9A74A', rubber: '#1F232A', glow: '#00E5FF', stripe: '#FF6B2B' },
        training_blue: { body: '#2F6FD6', trim: '#27354A', steel: '#CBD6E2', brass: '#D4A24C', rubber: '#252B33', glow: '#FF9E2C', stripe: '#FFF6E5' },
        desert_tan: { body: '#B59B72', trim: '#5A4A36', steel: '#B8C2CC', brass: '#D4A24C', rubber: '#332E28', glow: '#FF9E2C', stripe: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const rCanister = 0.072 * S;
    const rFuze = 0.044 * S;
    const L = strictLayout({
        S, len, halfL, rCanister, rFuze,
        rPin: 0.0055 * S, rRing: 0.034 * S,
        baseCapZ: -halfL + 0.036 * S,
        botCollarZ: -halfL + len * 0.21,
        midZ: -halfL + len * 0.44,
        topCollarZ: -halfL + len * 0.67,
        fuzeNeckZ: -halfL + len * 0.78,
        fuzeTopZ: halfL - 0.038 * S,
        spoonLen: len * 0.58,
        ventColumns, hasSafetyCage
    });

    const matBody = makeMat('mat_fb_body', 'primary_surface', {
        color: pal.body, roughness: 0.50, metalness: 0.16, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_fb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.26, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_fb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_fb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matBrass = makeMat('mat_fb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_fb_glass', 'glass_clear', {
        color: '#9FE6FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_fb_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fb_body) matByName.mat_fb_body.color.set(p.body);
        if (matByName.mat_fb_trim) matByName.mat_fb_trim.color.set(p.trim);
        if (matByName.mat_fb_rubber) matByName.mat_fb_rubber.color.set(p.rubber);
        if (matByName.mat_fb_steel) matByName.mat_fb_steel.color.set(p.steel);
        if (matByName.mat_fb_brass) matByName.mat_fb_brass.color.set(p.brass);
        if (matByName.mat_fb_core) {
            matByName.mat_fb_core.color.set(g);
            setDayEmissive(matByName.mat_fb_core, g, 0.35);
            setNightEmissive(matByName.mat_fb_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Main stepped tactical stun canister with hourglass waist & heavy upper/lower flanges
    const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseCapZ],
        [L.rCanister * 0.92, L.baseCapZ],
        [L.rCanister * 1.06, L.baseCapZ + 0.020 * S],
        [L.rCanister * 1.06, L.botCollarZ + 0.022 * S],
        [L.rCanister * 0.88, L.botCollarZ + 0.044 * S],
        [L.rCanister * 0.88, L.topCollarZ - 0.044 * S],
        [L.rCanister * 1.06, L.topCollarZ - 0.022 * S],
        [L.rCanister * 1.06, L.topCollarZ + 0.028 * S],
        [L.rCanister * 0.72, L.fuzeNeckZ - 0.010 * S],
        [0, L.fuzeNeckZ - 0.010 * S]
    ], 18));
    canisterGeo.rotateX(Math.PI * 0.5);
    const canisterMesh = markNamedPart(makeMesh('fb_main_canister', canisterGeo, matBody));
    spinPivot.add(canisterMesh);
    canisterGeo.dispose();

    // Knurled rubberized center grip sleeve
    const gripSpan = (L.topCollarZ - L.botCollarZ) * 0.46;
    const gripGeo = makeLatheProfile([
        [0, -gripSpan * 0.5],
        [L.rCanister * 0.96, -gripSpan * 0.5],
        [L.rCanister * 0.99, -gripSpan * 0.38],
        [L.rCanister * 0.99, gripSpan * 0.38],
        [L.rCanister * 0.96, gripSpan * 0.5],
        [0, gripSpan * 0.5]
    ], 18);
    gripGeo.rotateX(Math.PI * 0.5);
    const gripSleeve = markNamedPart(makeMesh('fb_grip_sleeve', gripGeo, matRubber));
    gripSleeve.position.set(0, 0, L.midZ);
    spinPivot.add(gripSleeve);
    gripGeo.dispose();

    // Heavy rubberized upper and lower shock bumpers
    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCanister * 1.02, -0.018 * S],
        [L.rCanister * 1.18, -0.010 * S],
        [L.rCanister * 1.18, 0.010 * S],
        [L.rCanister * 1.02, 0.018 * S],
        [0, 0.018 * S]
    ], 16));
    bumperGeo.rotateX(Math.PI * 0.5);
    for (const [tag, bz] of [['bot', L.botCollarZ - 0.018 * S], ['top', L.topCollarZ + 0.012 * S]]) {
        const bumper = markNamedPart(makeMesh(`fb_bumper_${tag}`, bumperGeo, matRubber));
        bumper.position.set(0, 0, bz);
        spinPivot.add(bumper);
    }
    bumperGeo.dispose();

    // Longitudinal armor ribs along waist
    const ribLen = Math.max(0.06 * S, (L.topCollarZ - L.botCollarZ) * 0.72);
    const ribGeo = makeRoundedBox(0.012 * S, 0.014 * S, ribLen, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`fb_waist_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.cos(ang) * (L.rCanister * 0.94), Math.sin(ang) * (L.rCanister * 0.94), L.midZ);
        rib.rotation.z = ang;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Stage 3B: Dual staggered rings of recessed flashbang vent ports
    const ventW = Math.min(0.036 * S, (Math.PI * 2 * L.rCanister * 0.56) / L.ventColumns);
    const ventLen = 0.034 * S;
    const ventGeo = makeRecessedPanel(ventW, 0.018 * S, ventLen, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '+y' });
    const ventGlowGeo = makeRoundedBox(ventW * 0.56, 0.005 * S, ventLen * 0.56, 0.0015 * S, 1, 2.2);
    const ventRows = [
        { tag: 'lo', z: L.botCollarZ + 0.016 * S, phase: 0 },
        { tag: 'hi', z: L.topCollarZ - 0.016 * S, phase: Math.PI / L.ventColumns }
    ];
    for (const row of ventRows) {
        for (let i = 0; i < L.ventColumns; i++) {
            const ang = (i / L.ventColumns) * Math.PI * 2 + row.phase;
            const rPort = L.rCanister * 1.03;
            const vent = makeMesh(`fb_vent_${row.tag}_${i + 1}`, ventGeo, matTrim);
            vent.position.set(Math.cos(ang) * rPort, Math.sin(ang) * rPort, row.z);
            vent.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(vent);

            const glowPad = makeMesh(`fb_vent_emitter_${row.tag}_${i + 1}`, ventGlowGeo, matGlow, false);
            const rGlow = L.rCanister * 1.015;
            glowPad.position.set(Math.cos(ang) * rGlow, Math.sin(ang) * rGlow, row.z);
            glowPad.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(glowPad);
        }
    }
    ventGeo.dispose();
    ventGlowGeo.dispose();

    // High-resolution tactical hazard & ordnance stencil decals (top & bottom faces for 4-view readability)
    const matHazardDecal = makeCanvasDecal('mat_fb_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#1E232A';
        for (let x = -h; x < w + h; x += 38) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 6, h * 0.18);
            ctx2d.lineTo(x - 12, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M84 STUN', w * 0.5, h * 0.44, w * 0.86);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('FLASH // 175dB', w * 0.5, h * 0.68, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

    const decalW = Math.min(0.088 * S, L.rCanister * 1.15);
    const decalH = Math.min(0.056 * S, gripSpan * 0.74);
    mountSurfaceDecal('fb_stencil_top', gripSleeve, matHazardDecal, [decalW, decalH], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('fb_stencil_bot', gripSleeve, matHazardDecal, [decalW, decalH], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Rear recessed blast diffuser cap & optional tactical safety cage + stabilizer fins
    const rearCapGeo = makeRecessedPanel(L.rCanister * 1.56, L.rCanister * 1.56, 0.042 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' });
    const rearCap = markNamedPart(makeMesh('fb_rear_diffuser_cap', rearCapGeo, matTrim));
    rearCap.position.set(0, 0, -L.halfL + 0.024 * S);
    spinPivot.add(rearCap);
    rearCapGeo.dispose();

    const rearEmitterGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.48, 0], [L.rCanister * 0.42, 0.010 * S], [0, 0.012 * S]
    ], 14);
    rearEmitterGeo.rotateX(-Math.PI * 0.5);
    const rearEmitter = markNamedPart(makeMesh('fb_rear_flash_core', rearEmitterGeo, matGlow, false));
    rearEmitter.position.set(0, 0, -L.halfL + 0.024 * S);
    spinPivot.add(rearEmitter);
    rearEmitterGeo.dispose();

    if (L.hasSafetyCage) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.072 * S, 0], [0.058 * S, 0.028 * S], [0.014 * S, 0.022 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const fin = makeMesh(`fb_diffuser_fin_${i + 1}`, finGeo, matSteel);
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.06, 0, ang - Math.PI * 0.5);
            fin.position.set(Math.cos(ang) * L.rCanister * 0.92, Math.sin(ang) * L.rCanister * 0.92, -L.halfL + 0.022 * S);
            spinPivot.add(fin);

            const rCage = L.rCanister * 1.13;
            makeStrutBetween(
                `fb_cage_rail_${i + 1}`,
                [Math.cos(ang) * rCage, Math.sin(ang) * rCage, L.botCollarZ - 0.016 * S],
                [Math.cos(ang) * rCage, Math.sin(ang) * rCage, L.topCollarZ + 0.010 * S],
                0.0055 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: spinPivot }
            );
        }
        finGeo.dispose();
    }

    // Stage 2: Faceted brass hex fuze bushing & core_pivot optical flash collar
    const fuzeHexGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCanister * 0.78, 0],
        [L.rCanister * 0.78, 0.026 * S],
        [L.rFuze * 1.12, 0.036 * S],
        [L.rFuze * 1.02, 0.064 * S],
        [0, 0.064 * S]
    ], 6)), 0.14);
    fuzeHexGeo.rotateX(Math.PI * 0.5);
    const fuzeCollar = markNamedPart(makeMesh('fb_fuze_hex_collar', fuzeHexGeo, matBrass));
    fuzeCollar.position.set(0, 0, L.topCollarZ + 0.018 * S);
    spinPivot.add(fuzeCollar);
    fuzeHexGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.fuzeNeckZ + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const strobeRingGeo = new THREE.TorusGeometry(L.rFuze * 1.08, 0.006 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('fb_strobe_core_ring', strobeRingGeo, matGlow, false)));
    strobeRingGeo.dispose();
    const coreShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const sh = makeMesh(`fb_core_node_${i + 1}`, coreShardGeo, matGlow, false);
        sh.position.set(Math.cos(a) * L.rFuze * 1.16, Math.sin(a) * L.rFuze * 1.16, 0);
        corePivot.add(sh);
    }
    coreShardGeo.dispose();

    // Stage 1: Sculpted striker housing, forward strobe emitter lens, safety spoon lever & pull-pin
    const strikerBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rFuze * 0.92, -L.rFuze * 0.72],
        [L.rFuze * 0.92, -L.rFuze * 0.72],
        [L.rFuze * 1.06, 0.004 * S],
        [L.rFuze * 0.76, L.rFuze * 1.02],
        [-L.rFuze * 0.76, L.rFuze * 1.02],
        [-L.rFuze * 1.06, 0.004 * S]
    ], 0.056 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S }));
    const strikerHead = markNamedPart(makeMesh('fb_striker_housing', strikerBodyGeo, matSteel));
    strikerHead.position.set(0, 0.004 * S, L.fuzeTopZ - 0.016 * S);
    spinPivot.add(strikerHead);
    strikerBodyGeo.dispose();

    const noseBezelGeo = makeRecessedPanel(L.rFuze * 1.44, L.rFuze * 1.44, 0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
    const noseBezel = markNamedPart(makeMesh('fb_nose_strobe_bezel', noseBezelGeo, matTrim));
    noseBezel.position.set(0, 0.002 * S, L.halfL - 0.020 * S);
    spinPivot.add(noseBezel);
    noseBezelGeo.dispose();

    const noseEmitterGeo = new THREE.SphereGeometry(L.rFuze * 0.44, 14, 10);
    const noseEmitter = markNamedPart(makeMesh('fb_nose_strobe_bulb', noseEmitterGeo, matGlow, false));
    noseEmitter.scale.set(1, 1, 0.65);
    noseEmitter.position.set(0, 0.002 * S, L.halfL - 0.014 * S);
    spinPivot.add(noseEmitter);
    noseEmitterGeo.dispose();

    const noseGlassGeo = new THREE.SphereGeometry(L.rFuze * 0.56, 16, 12);
    const noseGlass = markNamedPart(makeMesh('fb_nose_strobe_lens', noseGlassGeo, matGlass, false));
    noseGlass.scale.set(1, 1, 0.62);
    noseGlass.position.set(0, 0.002 * S, L.halfL - 0.012 * S);
    spinPivot.add(noseGlass);
    noseGlassGeo.dispose();

    // Hinged safety spoon lever (zeroed pivot at striker hinge)
    const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_lever_pivot', spinPivot, [0, L.rFuze * 0.88, L.fuzeTopZ - 0.010 * S], {
        role: 'lever_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
    }));
    const spoonOutY = L.rCanister * 1.18 - L.rFuze * 0.88;
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.016 * S],
        [-0.018 * S, 0.028 * S],
        [-0.052 * S, spoonOutY + 0.016 * S],
        [-L.spoonLen, spoonOutY + 0.012 * S],
        [-L.spoonLen - 0.016 * S, spoonOutY + 0.022 * S],
        [-L.spoonLen - 0.008 * S, spoonOutY + 0.005 * S],
        [-0.058 * S, spoonOutY + 0.002 * S],
        [-0.022 * S, 0.014 * S],
        [0.010 * S, 0.002 * S]
    ], 0.036 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    spoonPivot.add(markNamedPart(makeMesh('fb_safety_spoon_lever', spoonGeo, matSteel)));
    spoonGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.054 * S, 10);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    spoonPivot.add(makeMesh('fb_spoon_hinge_pin', hingePinGeo, matBrass));
    hingePinGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
    for (const [ri, rz] of [[1, -L.spoonLen * 0.42], [2, -L.spoonLen * 0.82]]) {
        const rivet = makeMesh(`fb_spoon_rivet_${ri}`, rivetGeo, matBrass);
        rivet.position.set(0, spoonOutY + 0.014 * S, rz);
        spoonPivot.add(rivet);
    }
    rivetGeo.dispose();

    // Sliding safety pull-pin & asymmetric steel pull ring
    const pinPivot = markNamedPart(mountPivotAtLocal('pull_pin_pivot', spinPivot, [L.rFuze * 0.88, L.rFuze * 0.14, L.fuzeTopZ - 0.022 * S], {
        role: 'pin_pull', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [0, 0.075 * S] }
    }));
    const pinShaftGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.056 * S, 10);
    pinShaftGeo.rotateZ(Math.PI * 0.5);
    const pinShaft = makeMesh('fb_pull_pin_shaft', pinShaftGeo, matBrass);
    pinShaft.position.set(-0.008 * S, 0, 0);
    pinPivot.add(pinShaft);
    pinShaftGeo.dispose();

    const ringOffset = makeOffsetGroup(pinPivot, 'pull_ring_offset', { rot: [0.22, -0.18, 0], pos: [0.018 * S + L.rRing * 0.88, 0, 0] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 10, 22);
    ringOffset.add(markNamedPart(makeMesh('fb_pull_pin_ring', ringGeo, matSteel)));
    ringGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, L.halfL], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flashbang_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
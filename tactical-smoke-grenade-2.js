// Asset: tactical_smoke_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: #7 projectile_ammo | Rig: projectile_flight | Flight Axis: +Z
// 4-Stage Precision Ordinance: Fuze & Safety Spoon -> Vented Collar & Beacon -> Ribbed Stencil Canister -> Recessed Discharge Nozzle & Fins

export const meta = {
    id: 'tactical_smoke_grenade',
    name: 'Tactical Smoke Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'smoke_grenade', 'tactical', 'canister', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        smokeColor: { type: 'select', group: 'style', default: 'emerald', options: ['emerald', 'amber', 'crimson', 'cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.64, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 4, step: 1 },
        hasBeaconRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Signal Canister', values: { smokeColor: 'emerald', accentColor: '', canisterLength: 0.48, finCount: 4, hasBeaconRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hand Smoke', values: { smokeColor: 'amber', accentColor: '', canisterLength: 0.40, finCount: 0, hasBeaconRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Launcher Smoke', values: { smokeColor: 'crimson', accentColor: '', canisterLength: 0.64, finCount: 4, hasBeaconRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Smoke', values: { smokeColor: 'cobalt', accentColor: '#00E5FF', canisterLength: 0.52, finCount: 3, hasBeaconRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Fin Tactical Smoke', values: { smokeColor: 'amber', accentColor: '#FF9E2C', canisterLength: 0.56, finCount: 3, hasBeaconRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_flashbang_canister', 'tactical_signal_flare', 'tactical_ammo_crate', 'tactical_trooper_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeRoundedBox,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const smokeColor = pick(options.smokeColor, ['emerald', 'amber', 'crimson', 'cobalt'], 'emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterLength = clamp(options.canisterLength, 0.40, 0.64, 0.48);
    const finCount = clampInt(options.finCount, 0, 4, 4);
    const hasBeaconRing = options.hasBeaconRing !== undefined ? Boolean(options.hasBeaconRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ smokeColor, accentColor, canisterLength, finCount, hasBeaconRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        emerald: { body: '#4A5D4E', band: '#3B8C5A', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2E333B', glow: '#39FF88', code: 'M18-GRN' },
        amber: { body: '#525964', band: '#E59A28', metal: '#C2CDD8', brass: '#D4A24C', rubber: '#2B3038', glow: '#FF9E2C', code: 'M18-AMB' },
        crimson: { body: '#4B4E56', band: '#C93B4B', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2C3037', glow: '#FF3B6B', code: 'M18-RED' },
        cobalt: { body: '#434C59', band: '#2F6FD6', metal: '#C4D0DC', brass: '#D4A24C', rubber: '#292E36', glow: '#00E5FF', code: 'M18-BLU' }
    };
    const pal = PALETTES[smokeColor] || PALETTES.emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: canisterLength * S,
        halfL: canisterLength * 0.5 * S,
        rBody: 0.088 * S,
        rCollar: 0.072 * S,
        rFuze: 0.040 * S,
        fuzeLen: 0.105 * S,
        collarLen: 0.068 * S,
        tailLen: 0.056 * S,
        finLen: 0.115 * S
    });

    const matCanister = makeMat('mat_smoke_canister', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matBand = makeMat('mat_smoke_band', 'cloth_accent', {
        color: pal.band, roughness: 0.58, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_smoke_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_smoke_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_smoke_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matOptic = makeMat('mat_smoke_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_smoke_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.smokeColor] || PALETTES.emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoke_canister) matByName.mat_smoke_canister.color.set(p.body);
        if (matByName.mat_smoke_band) matByName.mat_smoke_band.color.set(p.band);
        if (matByName.mat_smoke_metal) matByName.mat_smoke_metal.color.set(p.metal);
        if (matByName.mat_smoke_brass) matByName.mat_smoke_brass.color.set(p.brass);
        if (matByName.mat_smoke_rubber) matByName.mat_smoke_rubber.color.set(p.rubber);
        if (matByName.mat_smoke_glow) {
            matByName.mat_smoke_glow.color.set(g);
            setDayEmissive(matByName.mat_smoke_glow, g, 0.35);
            setNightEmissive(matByName.mat_smoke_glow, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const tailZ = -L.halfL;
    const bodyStartZ = tailZ + L.tailLen;
    const bodyEndZ = L.halfL - L.fuzeLen - L.collarLen;
    const collarEndZ = L.halfL - L.fuzeLen;
    const noseTipZ = L.halfL;

    // Stage 3: Main Ribbed Canister Fuselage (Watertight Lathe along +Z)
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bodyStartZ - 0.012 * S],
        [L.rBody * 0.78, bodyStartZ - 0.012 * S],
        [L.rBody * 0.94, bodyStartZ + 0.012 * S],
        [L.rBody, bodyStartZ + 0.036 * S],
        [L.rBody * 0.97, bodyStartZ + 0.065 * S],
        [L.rBody * 0.97, bodyEndZ - 0.048 * S],
        [L.rBody, bodyEndZ - 0.024 * S],
        [L.rBody * 0.92, bodyEndZ + 0.008 * S],
        [0, bodyEndZ + 0.008 * S]
    ], 18));
    bodyGeo.rotateX(Math.PI * 0.5);
    const bodyMesh = markNamedPart(makeMesh('proj_canister_body', bodyGeo, matCanister));
    spinPivot.add(bodyMesh);
    bodyGeo.dispose();

    // Color-coded tactical smoke band around mid-upper canister
    const bandZ0 = bodyEndZ - (bodyEndZ - bodyStartZ) * 0.36;
    const bandZ1 = bodyEndZ - (bodyEndZ - bodyStartZ) * 0.14;
    const bandGeo = makeLatheProfile([
        [L.rBody * 0.96, bandZ0],
        [L.rBody * 1.035, bandZ0 + 0.005 * S],
        [L.rBody * 1.035, bandZ1 - 0.005 * S],
        [L.rBody * 0.96, bandZ1]
    ], 18);
    bandGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_smoke_color_band', bandGeo, matBand)));
    bandGeo.dispose();

    // Protective rubberized bumper rings (forward & aft)
    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.92, -0.016 * S],
        [L.rBody * 1.10, -0.011 * S],
        [L.rBody * 1.11, 0.011 * S],
        [L.rBody * 0.92, 0.016 * S]
    ], 18));
    bumperGeo.rotateX(Math.PI * 0.5);
    const fwdBumper = markNamedPart(makeMesh('proj_bumper_ring_fwd', bumperGeo, matRubber));
    fwdBumper.position.set(0, 0, bodyEndZ - 0.018 * S);
    spinPivot.add(fwdBumper);
    const aftBumper = markNamedPart(makeMesh('proj_bumper_ring_aft', bumperGeo, matRubber));
    aftBumper.position.set(0, 0, bodyStartZ + 0.022 * S);
    spinPivot.add(aftBumper);
    bumperGeo.dispose();

    // Longitudinal tactical grip ribs on canister diagonals
    const ribLen = Math.max(0.08 * S, (bodyEndZ - bodyStartZ) * 0.52);
    const ribGeo = makeRoundedBox(0.012 * S, 0.016 * S, ribLen, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`proj_grip_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(Math.cos(a) * (L.rBody * 0.97), Math.sin(a) * (L.rBody * 0.97), (bodyStartZ + bodyEndZ) * 0.5 - 0.01 * S);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Tactical stencil & hazard chevron decal on unobstructed +X flank
    const matStencil = makeCanvasDecal('mat_smoke_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1F242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2C94C';
        for (let sx = -h; sx < w + h; sx += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 14, 0);
            ctx2d.lineTo(sx + 2, h * 0.24);
            ctx2d.lineTo(sx - 12, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMOKE', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.84, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('proj_canister_stencil', bodyMesh, matStencil, [0.095 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto',
        offsetUV: [0, 0], parent: spinPivot
    });

    // Stage 2: Stepped Vented Shoulder Collar & Rivets
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bodyEndZ - 0.008 * S],
        [L.rBody * 0.84, bodyEndZ - 0.008 * S],
        [L.rCollar * 1.08, bodyEndZ + 0.014 * S],
        [L.rCollar, bodyEndZ + L.collarLen * 0.55],
        [L.rCollar * 0.86, collarEndZ + 0.008 * S],
        [0, collarEndZ + 0.008 * S]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_shoulder_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.036 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S);
    const rivetGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const collarMidZ = bodyEndZ + L.collarLen * 0.50;
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`proj_upper_vent_${i + 1}`, ventGeo, matRubber);
        vent.position.set(Math.cos(a) * L.rCollar * 0.90, Math.sin(a) * L.rCollar * 0.90, collarMidZ);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const ar = (i * Math.PI) * 0.5;
        const rivet = makeMesh(`proj_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ar) * (L.rCollar * 1.01), Math.sin(ar) * (L.rCollar * 1.01), bodyEndZ + 0.014 * S);
        spinPivot.add(rivet);
    }
    ventGeo.dispose();
    rivetGeo.dispose();

    // Stage 1: Primary Focal Silhouette — Fuze Housing, Striker Cap, Twin Lugs, Pull-Pin & Safety Spoon
    const fuzeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, collarEndZ - 0.010 * S],
        [L.rFuze * 1.18, collarEndZ - 0.010 * S],
        [L.rFuze * 1.08, collarEndZ + L.fuzeLen * 0.25],
        [L.rFuze * 0.92, collarEndZ + L.fuzeLen * 0.68],
        [L.rFuze * 0.78, noseTipZ - 0.018 * S],
        [0, noseTipZ - 0.018 * S]
    ], 14));
    fuzeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_fuze_housing', fuzeGeo, matMetal)));
    fuzeGeo.dispose();

    const strikerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFuze * 1.85, L.rFuze * 1.55, 0.036 * S, 0.008 * S, 2, 2.35));
    const strikerCap = markNamedPart(makeMesh('proj_striker_cap', strikerCapGeo, matBrass));
    strikerCap.position.set(0, 0.004 * S, noseTipZ - 0.020 * S);
    spinPivot.add(strikerCap);
    strikerCapGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.032 * S], [0.016 * S, 0.042 * S], [0, 0.030 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`proj_fuze_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sgn * L.rFuze * 0.68, L.rFuze * 0.35, collarEndZ + L.fuzeLen * 0.28);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const pinZ = collarEndZ + L.fuzeLen * 0.52;
    const pinY = L.rFuze * 0.92;
    makeStrutBetween('proj_cotter_pin', [-L.rFuze * 1.05, pinY, pinZ], [L.rFuze * 1.25, pinY, pinZ], 0.0055 * S, matBrass, {
        embed: 0.004 * S, radialSeg: 8, parent: spinPivot
    });

    const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.0055 * S, 8, 18);
    const pullRing = markNamedPart(makeMesh('proj_pull_ring', ringGeo, matBrass));
    pullRing.position.set(L.rFuze * 1.25 + 0.028 * S, pinY, pinZ);
    pullRing.rotation.set(0.28, 0.35, 0);
    spinPivot.add(pullRing);
    ringGeo.dispose();

    // Sculpted Curved Safety Spoon Lever hugging the +Y flank from striker cap to mid-canister
    const spoonStartZ = bodyStartZ + (bodyEndZ - bodyStartZ) * 0.26;
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [spoonStartZ, L.rBody + 0.014 * S],
        [bodyEndZ - 0.010 * S, L.rBody + 0.018 * S],
        [collarEndZ + 0.012 * S, L.rCollar + 0.024 * S],
        [noseTipZ - 0.006 * S, L.rFuze + 0.022 * S],
        [noseTipZ - 0.002 * S, L.rFuze + 0.006 * S],
        [collarEndZ + 0.008 * S, L.rCollar + 0.010 * S],
        [bodyEndZ - 0.014 * S, L.rBody + 0.005 * S],
        [spoonStartZ + 0.006 * S, L.rBody + 0.001 * S]
    ], 0.028 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const safetySpoon = markNamedPart(makeMesh('proj_safety_spoon', spoonGeo, matMetal));
    spinPivot.add(safetySpoon);
    spoonGeo.dispose();

    const hingeGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const spoonHinge = makeMesh('proj_spoon_hinge', hingeGeo, matBrass);
    spoonHinge.position.set(0, L.rFuze + 0.006 * S, noseTipZ - 0.022 * S);
    spinPivot.add(spoonHinge);
    hingeGeo.dispose();

    // Stage 4: Rear Base Cap, Recessed Smoke-Discharge Nozzle & Optional Stabilizer Fins
    const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, tailZ + 0.010 * S],
        [L.rBody * 0.68, tailZ + 0.010 * S],
        [L.rBody * 0.88, tailZ + 0.028 * S],
        [L.rBody * 0.90, bodyStartZ + 0.010 * S],
        [0, bodyStartZ + 0.010 * S]
    ], 16));
    baseCapGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_base_cap', baseCapGeo, matMetal)));
    baseCapGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rBody * 1.16, L.rBody * 1.16, 0.032 * S, 0.014 * S, 0.018 * S, 0.004 * S);
    const rearNozzle = markNamedPart(makeMesh('proj_rear_nozzle', nozzleGeo, matRubber));
    rearNozzle.rotation.y = Math.PI;
    rearNozzle.position.set(0, 0, tailZ + 0.016 * S);
    spinPivot.add(rearNozzle);
    nozzleGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.34, 0], [L.rBody * 0.28, 0.014 * S], [0, 0.018 * S]
    ], 12);
    coreCapGeo.rotateX(-Math.PI * 0.5);
    const nozzleCore = makeMesh('proj_nozzle_core', coreCapGeo, matGlow, false);
    nozzleCore.position.set(0, 0, tailZ + 0.018 * S);
    spinPivot.add(nozzleCore);
    coreCapGeo.dispose();

    if (finCount > 0) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [L.finLen * 0.88, 0],
            [L.finLen, 0.036 * S],
            [L.finLen * 0.42, 0.052 * S],
            [0.014 * S, 0.044 * S]
        ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
        for (let i = 0; i < finCount; i++) {
            const ang = (i / finCount) * Math.PI * 2 + Math.PI * 0.25;
            const fin = markNamedPart(makeMesh(`proj_tail_fin_${i + 1}`, finGeo, matMetal));
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.06, 0, ang);
            fin.position.set(Math.cos(ang) * (L.rBody * 0.84), Math.sin(ang) * (L.rBody * 0.84), tailZ + 0.022 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();
    }

    // Optional Active Tactical Beacon Ring on core_pivot (localized <= 10% accent)
    if (hasBeaconRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarMidZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const beaconRingGeo = new THREE.TorusGeometry(L.rCollar * 1.18, 0.0065 * S, 8, 20);
        corePivot.add(makeMesh('proj_beacon_ring', beaconRingGeo, matGlow, false));
        beaconRingGeo.dispose();

        const lensGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const pod = makeMesh(`proj_beacon_optic_${i + 1}`, lensGeo, matOptic, false);
            pod.position.set(Math.cos(a) * L.rCollar * 1.20, Math.sin(a) * L.rCollar * 1.20, 0);
            corePivot.add(pod);
        }
        lensGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_smoke_grenade_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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
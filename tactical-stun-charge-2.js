// Asset: tactical_stun_charge | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (guided_ordnance) | Rig: projectile_flight | Pivot: center (+Z forward)
export const meta = {
    id: 'tactical_stun_charge',
    name: 'Tactical Stun Charge',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'stun', 'tactical', 'charge', 'scifi', 'trooper', 'ordnance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'riot_blue', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasArcCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Stun Charge', values: { colorway: 'spec_ops', accentColor: '', chargeLength: 0.56, finCount: 4, hasArcCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher Canister', values: { colorway: 'riot_blue', accentColor: '', chargeLength: 0.44, finCount: 3, hasArcCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Payload', values: { colorway: 'hazard_amber', accentColor: '', chargeLength: 0.72, finCount: 6, hasArcCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Arc Pulse', values: { colorway: 'spec_ops', accentColor: '#00E5FF', chargeLength: 0.60, finCount: 4, hasArcCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '5-Fin Tactical Riot', values: { colorway: 'riot_blue', accentColor: '#FF9E2C', chargeLength: 0.52, finCount: 5, hasArcCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_breach_shield', 'pulse_carbine_rifle', 'emp_shockwave_ring', 'tactical_med_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops', 'riot_blue', 'hazard_amber'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLength = clamp(options.chargeLength, 0.44, 0.72, 0.56);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasArcCage = options.hasArcCage !== undefined ? Boolean(options.hasArcCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLength, finCount, hasArcCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        spec_ops: { armor: '#46505C', metal: '#B8C4D0', brass: '#D4A24C', grip: '#2B3038', fin: '#3A414A', glow: '#00E5FF', stripe: '#FF9E2C' },
        riot_blue: { armor: '#2F6FD6', metal: '#C6D2DE', brass: '#8FA4BC', grip: '#252B34', fin: '#38465A', glow: '#4DF3FF', stripe: '#EEF5FB' },
        hazard_amber: { armor: '#D68928', metal: '#A6B2BE', brass: '#D4A24C', grip: '#2A2D33', fin: '#3A414A', glow: '#FF9E2C', stripe: '#22262C' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = chargeLength * S;
    const halfLen = totalLen * 0.5;
    const noseLen = totalLen * 0.24;
    const tailLen = totalLen * 0.23;
    const L = strictLayout({
        S,
        len: totalLen,
        halfL: halfLen,
        noseLen,
        tailLen,
        zNoseStart: halfLen - noseLen,
        zTailEnd: -halfLen + tailLen,
        zCoreStart: -totalLen * 0.11,
        zCoreEnd: totalLen * 0.15,
        zCoreMid: totalLen * 0.02,
        rBody: 0.068 * S,
        rWaist: 0.048 * S,
        rNose: 0.056 * S,
        rTail: 0.050 * S,
        rCage: 0.066 * S,
        finLen: tailLen * 0.92,
        finSpan: 0.054 * S
    });

    const matArmor = makeMat('mat_stun_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.08,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_stun_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_stun_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_stun_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matFin = makeMat('mat_stun_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.68, metalness: 0.06,
        microKind: 'carbon_weave', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_stun_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false,
        aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_stun_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stun_armor) matByName.mat_stun_armor.color.set(p.armor);
        if (matByName.mat_stun_metal) matByName.mat_stun_metal.color.set(p.metal);
        if (matByName.mat_stun_brass) matByName.mat_stun_brass.color.set(p.brass);
        if (matByName.mat_stun_grip) matByName.mat_stun_grip.color.set(p.grip);
        if (matByName.mat_stun_fin) matByName.mat_stun_fin.color.set(p.fin);
        if (matByName.mat_stun_core) {
            matByName.mat_stun_core.color.set(g);
            setDayEmissive(matByName.mat_stun_core, g, 0.42);
            setNightEmissive(matByName.mat_stun_core, g, 1.60);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Split Impact-Sensor Warhead & Proximity Optic (+Z)
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.96, 0],
        [L.rBody * 1.02, L.noseLen * 0.18],
        [L.rNose * 1.04, L.noseLen * 0.56],
        [L.rNose * 0.78, L.noseLen * 0.84],
        [L.rNose * 0.56, L.noseLen * 0.95],
        [0, L.noseLen * 0.95]
    ], 18));
    noseGeo.rotateX(Math.PI * 0.5);
    const noseMesh = markNamedPart(makeMesh('stun_nose_radome', noseGeo, matArmor));
    noseMesh.position.set(0, 0, L.zNoseStart);
    spinPivot.add(noseMesh);
    noseGeo.dispose();

    const seekerRecessGeo = makeRecessedPanel(L.rNose * 0.86, L.rNose * 0.86, 0.022 * S, 0.008 * S, 0.012 * S, 0.003 * S, { face: '+z' });
    const seekerRecess = markNamedPart(makeMesh('stun_seeker_recess', seekerRecessGeo, matMetal));
    seekerRecess.position.set(0, 0, L.halfL - 0.015 * S);
    spinPivot.add(seekerRecess);
    seekerRecessGeo.dispose();

    const seekerCoreGeo = makeLatheProfile([
        [0, 0], [L.rNose * 0.24, 0], [L.rNose * 0.22, 0.008 * S], [0, 0.010 * S]
    ], 14);
    seekerCoreGeo.rotateX(Math.PI * 0.5);
    const seekerCore = makeMesh('stun_seeker_core', seekerCoreGeo, matGlow, false);
    seekerCore.position.set(0, 0, L.halfL - 0.014 * S);
    spinPivot.add(seekerCore);
    seekerCoreGeo.dispose();

    const seekerLensGeo = makeLatheProfile([
        [0, 0], [L.rNose * 0.30, 0], [L.rNose * 0.28, 0.008 * S],
        [L.rNose * 0.18, 0.015 * S], [0, 0.018 * S]
    ], 16);
    seekerLensGeo.rotateX(Math.PI * 0.5);
    const seekerLens = markNamedPart(makeMesh('stun_seeker_lens', seekerLensGeo, matGlass, false));
    seekerLens.position.set(0, 0, L.halfL - 0.012 * S);
    spinPivot.add(seekerLens);
    seekerLensGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.noseLen * 0.58, 0], [L.noseLen * 0.44, 0.026 * S],
        [L.noseLen * 0.12, 0.032 * S], [0, 0.016 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bumper = makeMesh(`stun_nose_bumper_${i + 1}`, bumperGeo, matMetal);
        bumper.rotation.order = 'ZYX';
        bumper.rotation.set(0, 0, ang);
        bumper.position.set(Math.cos(ang) * (L.rNose * 0.84), Math.sin(ang) * (L.rNose * 0.84), L.zNoseStart + 0.012 * S);
        spinPivot.add(bumper);
    }
    bumperGeo.dispose();

    // Asymmetric tactical safety-pull arming lug & ring
    const lugGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.4);
    const armingLug = markNamedPart(makeMesh('stun_arming_lug', lugGeo, matBrass));
    armingLug.position.set(L.rBody * 0.62, L.rBody * 0.72, L.zNoseStart - 0.016 * S);
    armingLug.rotation.z = -0.68;
    spinPivot.add(armingLug);
    lugGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0042 * S, 8, 16);
    const armingRing = markNamedPart(makeMesh('stun_arming_ring', pullRingGeo, matBrass));
    armingRing.position.set(L.rBody * 0.82, L.rBody * 0.94, L.zNoseStart - 0.016 * S);
    armingRing.rotation.set(0.28, 0.52, -0.68);
    spinPivot.add(armingRing);
    pullRingGeo.dispose();

    // Stage 2: Retention Collars, Acoustic Vents & Waisted Stun Capacitor Core
    const collarLen = Math.max(0.042 * S, L.zNoseStart - L.zCoreEnd);
    const frontCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWaist * 1.05, 0], [L.rBody * 1.12, collarLen * 0.22],
        [L.rBody * 1.14, collarLen * 0.78], [L.rBody * 0.98, collarLen], [0, collarLen]
    ], 18));
    frontCollarGeo.rotateX(Math.PI * 0.5);
    const frontCollar = markNamedPart(makeMesh('stun_front_collar', frontCollarGeo, matMetal));
    frontCollar.position.set(0, 0, L.zCoreEnd);
    spinPivot.add(frontCollar);
    frontCollarGeo.dispose();

    const rearCollarLen = 0.038 * S;
    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 1.04, 0], [L.rBody * 1.12, rearCollarLen * 0.35],
        [L.rBody * 1.10, rearCollarLen * 0.75], [L.rWaist * 1.05, rearCollarLen], [0, rearCollarLen]
    ], 18));
    rearCollarGeo.rotateX(Math.PI * 0.5);
    const rearCollar = markNamedPart(makeMesh('stun_rear_collar', rearCollarGeo, matMetal));
    rearCollar.position.set(0, 0, L.zCoreStart - rearCollarLen);
    spinPivot.add(rearCollar);
    rearCollarGeo.dispose();

    const coreLen = L.zCoreEnd - L.zCoreStart + 0.016 * S;
    const coreCylGeo = makeLatheProfile([
        [0, 0], [L.rWaist, 0], [L.rWaist * 0.92, coreLen * 0.22],
        [L.rWaist * 0.92, coreLen * 0.78], [L.rWaist, coreLen], [0, coreLen]
    ], 16);
    coreCylGeo.rotateX(Math.PI * 0.5);
    const coreCyl = markNamedPart(makeMesh('stun_core_cylinder', coreCylGeo, matGrip));
    coreCyl.position.set(0, 0, L.zCoreStart - 0.008 * S);
    spinPivot.add(coreCyl);
    coreCylGeo.dispose();

    const emitBandGeo = new THREE.TorusGeometry(L.rWaist * 0.96, 0.0052 * S, 8, 20);
    for (let i = 0; i < 3; i++) {
        const t = (i + 1) / 4;
        const band = makeMesh(`stun_emit_band_${i + 1}`, emitBandGeo, matGlow, false);
        band.position.set(0, 0, L.zCoreStart + (L.zCoreEnd - L.zCoreStart) * t);
        spinPivot.add(band);
    }
    emitBandGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.036 * S, 0.016 * S, 0.004 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const vent = makeMesh(`stun_vent_port_${i + 1}`, ventGeo, matBrass);
        vent.position.set(Math.cos(a) * (L.rBody * 1.06), Math.sin(a) * (L.rBody * 1.06), L.zCoreEnd + collarLen * 0.5);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 3: Rear Armored Housing, Knurled Grip Ribs, Induction Coil & Tactical Stencil
    const housingLen = Math.max(0.06 * S, (L.zCoreStart - rearCollarLen) - L.zTailEnd + 0.016 * S);
    const housingGeo = makeLatheProfile([
        [0, 0], [L.rTail * 1.08, 0], [L.rBody, housingLen * 0.16],
        [L.rBody * 1.02, housingLen * 0.82], [L.rBody, housingLen], [0, housingLen]
    ], 18);
    housingGeo.rotateX(Math.PI * 0.5);
    const rearHousing = markNamedPart(makeMesh('stun_rear_housing', housingGeo, matArmor));
    rearHousing.position.set(0, 0, L.zTailEnd - 0.008 * S);
    spinPivot.add(rearHousing);
    housingGeo.dispose();

    const gripRibLen = housingLen * 0.68;
    const gripRibGeo = makeRoundedBox(0.014 * S, 0.012 * S, gripRibLen, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`stun_grip_rib_${i + 1}`, gripRibGeo, matGrip);
        rib.position.set(Math.cos(a) * (L.rBody * 0.98), Math.sin(a) * (L.rBody * 0.98), L.zTailEnd + housingLen * 0.48);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    gripRibGeo.dispose();

    const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, housingLen * 0.78, 0.003 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`stun_side_rail_${sgn > 0 ? 'l' : 'r'}`, guideRailGeo, matMetal);
        rail.position.set(sgn * (L.rBody + 0.003 * S), 0, L.zTailEnd + housingLen * 0.48);
        spinPivot.add(rail);
    }
    guideRailGeo.dispose();

    const coilPts = [];
    const coilStartZ = L.zCoreStart - rearCollarLen * 0.85;
    const coilEndZ = L.zCoreStart - rearCollarLen * 0.12;
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rBody * 1.11;
        coilPts.push([Math.cos(ang) * r, Math.sin(ang) * r, coilStartZ + t * (coilEndZ - coilStartZ)]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0048 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('stun_coil_wrap', coilGeo, matBrass)));
    coilGeo.dispose();

    const matStencil = makeCanvasDecal('mat_stun_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 14, 0);
            ctx2d.lineTo(x + 2, h * 0.34);
            ctx2d.lineTo(x - 12, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STUN-M9', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('stun_status_decal', rearHousing, matStencil, [0.056 * S, 0.032 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Tapered Tail Cone, Canted Stabilizer Fins & Recessed Acoustic Thruster Bell
    const tailConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTail * 0.72, 0], [L.rTail * 0.86, L.tailLen * 0.28],
        [L.rTail * 1.06, L.tailLen * 0.88], [L.rBody * 0.96, L.tailLen], [0, L.tailLen]
    ], 16));
    tailConeGeo.rotateX(Math.PI * 0.5);
    const tailCone = markNamedPart(makeMesh('stun_tail_cone', tailConeGeo, matFin));
    tailCone.position.set(0, 0, -L.halfL + 0.012 * S);
    spinPivot.add(tailCone);
    tailConeGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.88, 0],
        [L.finLen, L.finSpan * 0.42],
        [L.finLen * 0.52, L.finSpan],
        [L.finLen * 0.16, L.finSpan * 0.92],
        [0, L.finSpan * 0.34]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`stun_stabilizer_fin_${i + 1}`, finGeo, matFin));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.078, 0, ang);
        fin.position.set(Math.cos(ang) * (L.rTail * 0.78), Math.sin(ang) * (L.rTail * 0.78), -L.halfL + 0.018 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const bellGeo = makeRecessedPanel(L.rTail * 1.24, L.rTail * 1.24, 0.026 * S, 0.009 * S, 0.015 * S, 0.003 * S, { face: '+z' });
    const thrusterBell = markNamedPart(makeMesh('stun_thruster_bell', bellGeo, matMetal));
    thrusterBell.rotation.y = Math.PI;
    thrusterBell.position.set(0, 0, -L.halfL + 0.016 * S);
    spinPivot.add(thrusterBell);
    bellGeo.dispose();

    const thrusterCoreGeo = makeLatheProfile([
        [0, 0], [L.rTail * 0.34, 0], [L.rTail * 0.30, 0.008 * S], [0, 0.010 * S]
    ], 14);
    thrusterCoreGeo.rotateX(-Math.PI * 0.5);
    const thrusterCore = makeMesh('stun_thruster_core', thrusterCoreGeo, matGlow, false);
    thrusterCore.position.set(0, 0, -L.halfL + 0.016 * S);
    spinPivot.add(thrusterCore);
    thrusterCoreGeo.dispose();

    // Conditional Structure: Counter-Rotating Stun Arc Emitter Cage (core_pivot)
    if (hasArcCage) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [0, 0, L.zCoreMid], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const cageSpan = (L.zCoreEnd - L.zCoreStart) * 0.76;
        const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.0062 * S, 8, 20);
        for (const [tag, zOff] of [['f', cageSpan * 0.5], ['r', -cageSpan * 0.5]]) {
            const ring = makeMesh(`stun_arc_ring_${tag}`, cageRingGeo, matBrass);
            ring.position.set(0, 0, zOff);
            corePivot.add(ring);
        }
        cageRingGeo.dispose();

        const arcStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, cageSpan + 0.014 * S, 0.003 * S, 2, 2.4));
        const arcNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const strut = makeMesh(`stun_arc_strut_${i + 1}`, arcStrutGeo, matMetal);
            strut.position.set(Math.cos(a) * L.rCage, Math.sin(a) * L.rCage, 0);
            strut.rotation.z = a;
            corePivot.add(strut);

            const node = makeMesh(`stun_arc_node_${i + 1}`, arcNodeGeo, matGlow, false);
            node.position.set(Math.cos(a) * (L.rCage + 0.008 * S), Math.sin(a) * (L.rCage + 0.008 * S), 0);
            corePivot.add(node);
        }
        arcStrutGeo.dispose();
        arcNodeGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.halfL], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stun_charge', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
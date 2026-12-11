// Asset: tactical_flash_charge | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_flash_charge',
    name: 'Tactical Flash Charge',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'flash', 'tactical', 'scifi', 'ordnance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'hazard_amber', 'arctic_ops', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.76, step: 0.07 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasArcCapacitor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Slate', values: { colorway: 'tactical_slate', accentColor: '', chargeLength: 0.62, finCount: 4, hasArcCapacitor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher', values: { colorway: 'arctic_ops', accentColor: '', chargeLength: 0.48, finCount: 3, hasArcCapacitor: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Stun Pod', values: { colorway: 'hazard_amber', accentColor: '', chargeLength: 0.76, finCount: 4, hasArcCapacitor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Strobe Charge', values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', chargeLength: 0.69, finCount: 4, hasArcCapacitor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Fin Hazard Unit', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', chargeLength: 0.55, finCount: 3, hasArcCapacitor: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_smoke_canister', 'emp_arc_grenade', 'micro_seeker_missile', 'scifi_breacher_trooper'],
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

    const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'arctic_ops', 'cyber_cobalt'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLength = clamp(options.chargeLength, 0.48, 0.76, 0.62);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const hasArcCapacitor = options.hasArcCapacitor !== undefined ? Boolean(options.hasArcCapacitor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLength, finCount, hasArcCapacitor, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#47515E', metal: '#B8C4D0', trim: '#2E343D', grip: '#252930', glow: '#00E5FF', band: '#D4A24C' },
        hazard_amber: { body: '#D98E2B', metal: '#B5C0CC', trim: '#323842', grip: '#262A30', glow: '#FF9E2C', band: '#2B3038' },
        arctic_ops: { body: '#DCE5EE', metal: '#9AA7B5', trim: '#4A5563', grip: '#343C46', glow: '#38D9FF', band: '#2F6FD6' },
        cyber_cobalt: { body: '#2B4C7E', metal: '#C4D0DC', trim: '#222834', grip: '#1D222C', glow: '#00E5FF', band: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = chargeLength * S;
    const halfL = totalLen * 0.5;
    const noseLen = 0.145 * S;
    const collarLen = 0.115 * S;
    const tailLen = 0.095 * S;
    const collarZ = halfL - noseLen - collarLen * 0.5;
    const bodyStartZ = -halfL + tailLen * 0.55;
    const bodyEndZ = halfL - noseLen;

    const L = strictLayout({
        S,
        totalLen,
        halfL,
        rBody: 0.056 * S,
        rCollar: 0.072 * S,
        rNose: 0.048 * S,
        rTail: 0.044 * S,
        noseLen,
        collarLen,
        tailLen,
        collarZ,
        bodyStartZ,
        bodyEndZ,
        noseTipZ: halfL + 0.012 * S,
        tailTipZ: -halfL - 0.018 * S,
        finLen: 0.125 * S,
        finSpan: 0.068 * S
    });

    const matBody = makeMat('mat_charge_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.36,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_charge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_charge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.34, hdrMetalness: 0.72,
        aoAxis: 'radial_y'
    });
    const matBand = makeMat('mat_charge_band', 'secondary_trim', {
        color: pal.band, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78,
        aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_charge_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.80, metalness: 0.04,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matOptic = makeMat('mat_charge_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_charge_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_charge_body) matByName.mat_charge_body.color.set(p.body);
        if (matByName.mat_charge_metal) matByName.mat_charge_metal.color.set(p.metal);
        if (matByName.mat_charge_trim) matByName.mat_charge_trim.color.set(p.trim);
        if (matByName.mat_charge_band) matByName.mat_charge_band.color.set(p.band);
        if (matByName.mat_charge_grip) matByName.mat_charge_grip.color.set(p.grip);
        if (matByName.mat_charge_core) {
            matByName.mat_charge_core.color.set(g);
            setDayEmissive(matByName.mat_charge_core, g, 0.42);
            setNightEmissive(matByName.mat_charge_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Main Canister Chassis
    const bodyGeo = makeLatheProfile([
        [0, L.bodyStartZ],
        [L.rTail, L.bodyStartZ],
        [L.rTail * 1.12, L.bodyStartZ + 0.03 * S],
        [L.rBody, L.bodyStartZ + 0.065 * S],
        [L.rBody, L.collarZ - L.collarLen * 0.55],
        [L.rBody * 0.90, L.collarZ - L.collarLen * 0.42],
        [L.rBody * 0.90, L.bodyEndZ],
        [0, L.bodyEndZ]
    ], 18);
    bodyGeo.rotateX(Math.PI * 0.5);
    const mainBody = markNamedPart(makeMesh('charge_main_body', bodyGeo, matBody));
    spinPivot.add(mainBody);
    bodyGeo.dispose();

    // Stage 1: Split Tactical Nose Radome, Proximity Seeker Optic & Forward Canards
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.96, 0],
        [L.rBody * 1.02, 0.022 * S],
        [L.rNose * 1.06, 0.062 * S],
        [L.rNose * 0.84, 0.115 * S],
        [L.rNose * 0.58, L.noseLen],
        [0, L.noseLen]
    ], 16), 0.14);
    noseGeo.rotateX(Math.PI * 0.5);
    const noseRadome = markNamedPart(makeMesh('charge_nose_radome', noseGeo, matTrim));
    noseRadome.position.set(0, 0, L.bodyEndZ - 0.01 * S);
    spinPivot.add(noseRadome);
    noseGeo.dispose();

    const noseRecessGeo = makeRecessedPanel(0.052 * S, 0.052 * S, 0.026 * S, 0.008 * S, 0.012 * S, 0.003 * S);
    const noseRecess = markNamedPart(makeMesh('charge_nose_recess', noseRecessGeo, matMetal));
    noseRecess.position.set(0, 0, L.halfL - 0.012 * S);
    spinPivot.add(noseRecess);
    noseRecessGeo.dispose();

    const opticGeo = new THREE.SphereGeometry(0.021 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    opticGeo.rotateX(Math.PI * 0.5);
    const noseOptic = markNamedPart(makeMesh('charge_nose_optic', opticGeo, matOptic, false));
    noseOptic.position.set(0, 0, L.halfL - 0.004 * S);
    spinPivot.add(noseOptic);
    opticGeo.dispose();

    const emitterDotGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const noseEmitter = makeMesh('charge_nose_emitter', emitterDotGeo, matGlow, false);
    noseEmitter.position.set(0, 0, L.halfL - 0.005 * S);
    spinPivot.add(noseEmitter);
    emitterDotGeo.dispose();

    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.058 * S, 0], [0.044 * S, 0.026 * S], [0.012 * S, 0.024 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const canard = makeMesh(`charge_canard_${i + 1}`, canardGeo, matMetal);
        canard.rotation.order = 'ZYX';
        canard.rotation.set(0, 0, ang);
        canard.position.set(Math.cos(ang) * (L.rNose * 0.82), Math.sin(ang) * (L.rNose * 0.82), L.bodyEndZ + 0.018 * S);
        spinPivot.add(canard);
    }
    canardGeo.dispose();

    // Stage 2: Wide Flash-Emitter Collar, Recessed Strobe Bays & Optional Arc Capacitor
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarLen * 0.5],
        [L.rBody * 0.98, -L.collarLen * 0.5],
        [L.rCollar, -L.collarLen * 0.34],
        [L.rCollar * 1.03, 0],
        [L.rCollar, L.collarLen * 0.34],
        [L.rBody * 0.98, L.collarLen * 0.5],
        [0, L.collarLen * 0.5]
    ], 16), 0.16);
    collarGeo.rotateX(Math.PI * 0.5);
    const emitterCollar = markNamedPart(makeMesh('charge_emitter_collar', collarGeo, matMetal));
    emitterCollar.position.set(0, 0, L.collarZ);
    spinPivot.add(emitterCollar);
    collarGeo.dispose();

    const portGeo = makeRecessedPanel(0.032 * S, 0.068 * S, 0.020 * S, 0.005 * S, 0.009 * S, 0.0025 * S);
    const strobeGeo = makeRoundedBox(0.018 * S, 0.050 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const port = makeMesh(`charge_flash_port_${i + 1}`, portGeo, matTrim);
        port.position.set(Math.cos(a) * (L.rCollar - 0.004 * S), Math.sin(a) * (L.rCollar - 0.004 * S), L.collarZ);
        port.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(port);

        const strobe = makeMesh(`charge_flash_strobe_${i + 1}`, strobeGeo, matGlow, false);
        strobe.position.set(Math.cos(a) * (L.rCollar + 0.001 * S), Math.sin(a) * (L.rCollar + 0.001 * S), L.collarZ);
        strobe.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(strobe);
    }
    portGeo.dispose();
    strobeGeo.dispose();

    // Stage 3 Details: Clamp Bands, Protective Rails, Knurled Grip Wrap & Hazard Stencil
    const bandGeo = makeLatheProfile([
        [L.rBody * 0.94, 0],
        [L.rBody * 1.14, 0.004 * S],
        [L.rBody * 1.14, 0.022 * S],
        [L.rBody * 0.94, 0.026 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    const bandZList = [L.bodyStartZ + 0.065 * S, -0.02 * S, L.collarZ - L.collarLen * 0.5 - 0.026 * S];
    for (let bi = 0; bi < bandZList.length; bi++) {
        const band = makeMesh(`charge_clamp_band_${bi + 1}`, bandGeo, bi === 1 ? matBand : matMetal);
        band.position.set(0, 0, bandZList[bi]);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const railLen = Math.max(0.11 * S, (L.collarZ - L.collarLen * 0.5) - (L.bodyStartZ + 0.08 * S));
    const railCenterZ = ((L.bodyStartZ + 0.08 * S) + (L.collarZ - L.collarLen * 0.5)) * 0.5;
    const railGeo = makeRoundedBox(0.012 * S, 0.012 * S, railLen, 0.003 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rail = makeMesh(`charge_bumper_rail_${i + 1}`, railGeo, matTrim);
        rail.position.set(Math.cos(a) * (L.rBody - 0.002 * S), Math.sin(a) * (L.rBody - 0.002 * S), railCenterZ);
        spinPivot.add(rail);
    }
    railGeo.dispose();

    const wrapPts = [];
    const wrapZ0 = L.bodyStartZ + 0.095 * S;
    const wrapSpan = Math.max(0.08 * S, railLen * 0.45);
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rBody + 0.0035 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapZ0 + t * wrapSpan]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0055 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('charge_grip_wrap', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const matStencil = makeCanvasDecal('mat_charge_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A838';
        for (let sx = -h; sx < w + h; sx += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 14, 0);
            ctx2d.lineTo(sx + 14 + h * 0.28, h * 0.28);
            ctx2d.lineTo(sx + h * 0.28, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FL-09 STUN', w * 0.5, h * 0.66, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('charge_hazard_stencil', mainBody, matStencil, [0.056 * S, 0.036 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto',
        offsetUV: [0, -(railCenterZ - 0.015 * S)], parent: spinPivot
    });

    // Asymmetric Tactical Arming Lever Clip (Hero Focal Detail)
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.115 * S, 0.004 * S], [0.125 * S, 0.022 * S],
        [0.088 * S, 0.026 * S], [0.012 * S, 0.016 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    const armingLever = markNamedPart(makeMesh('charge_arming_lever', leverGeo, matBand));
    armingLever.position.set(L.rBody * 0.94, 0, railCenterZ - 0.05 * S);
    armingLever.rotation.z = -Math.PI * 0.5;
    spinPivot.add(armingLever);
    leverGeo.dispose();

    const pinGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 6, 14);
    const armingPin = makeMesh('charge_arming_pin', pinGeo, matMetal);
    armingPin.position.set(L.rBody * 1.15, 0.014 * S, railCenterZ + 0.055 * S);
    armingPin.rotation.y = Math.PI * 0.5;
    spinPivot.add(armingPin);
    pinGeo.dispose();

    // Stage 4: Helical Stabilizer Fins & Recessed Rear Boost Nozzle
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.finLen * 0.90, 0], [L.finLen, L.finSpan * 0.42],
        [L.finLen * 0.62, L.finSpan], [L.finLen * 0.24, L.finSpan * 0.88],
        [0.012 * S, L.finSpan * 0.22]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`charge_fin_${i + 1}`, finGeo, matTrim));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(Math.cos(ang) * (L.rTail * 0.88), Math.sin(ang) * (L.rTail * 0.88), L.bodyStartZ + 0.01 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTail * 1.92, L.rTail * 1.92, 0.048 * S, 0.011 * S, 0.024 * S, 0.004 * S);
    const rearNozzle = markNamedPart(makeMesh('charge_rear_nozzle', nozzleGeo, matMetal));
    rearNozzle.rotation.y = Math.PI;
    rearNozzle.position.set(0, 0, L.bodyStartZ - 0.016 * S);
    spinPivot.add(rearNozzle);
    nozzleGeo.dispose();

    const igniterGeo = new THREE.CylinderGeometry(L.rTail * 0.42, L.rTail * 0.28, 0.016 * S, 12);
    igniterGeo.rotateX(Math.PI * 0.5);
    const rearIgniter = makeMesh('charge_rear_igniter', igniterGeo, matGlow, false);
    rearIgniter.position.set(0, 0, L.bodyStartZ - 0.018 * S);
    spinPivot.add(rearIgniter);
    igniterGeo.dispose();

    // Optional Rotating Arc Capacitor Ring (core_pivot)
    if (hasArcCapacitor) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.collarZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rCollar + 0.022 * S, 0.0065 * S, 8, 22);
        corePivot.add(makeMesh('charge_arc_ring', ringGeo, matGlow, false));
        ringGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const arcNode = makeMesh(`charge_arc_node_${i + 1}`, nodeGeo, matGlow, false);
            arcNode.position.set(Math.cos(a) * (L.rCollar + 0.026 * S), Math.sin(a) * (L.rCollar + 0.026 * S), 0);
            corePivot.add(arcNode);
        }
        nodeGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flash_charge_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
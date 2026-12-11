// Asset: tactical_stun_charge | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (guided_ordnance) | Rig: projectile_flight | Pivot: center

export const meta = {
    id: 'tactical_stun_charge',
    name: 'Tactical Stun Charge',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'tactical_ordnance'],
    sceneTags: ['projectile', 'stun', 'charge', 'tactical', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'hazard_amber', 'arctic_ops'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'emp_prongs', options: ['emp_prongs', 'flash_dome', 'breach_spike'] },
        bodyLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasCapacitorRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'EMP Prong Stun Charge',
            values: { colorway: 'tactical_slate', warheadStyle: 'emp_prongs', bodyLength: 0.58, finCount: 4, hasCapacitorRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Flash Canister',
            values: { colorway: 'arctic_ops', warheadStyle: 'flash_dome', bodyLength: 0.46, finCount: 3, hasCapacitorRing: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Breach Charge',
            values: { colorway: 'hazard_amber', warheadStyle: 'breach_spike', bodyLength: 0.72, finCount: 4, hasCapacitorRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Armed Night Pulse',
            values: { colorway: 'tactical_slate', warheadStyle: 'emp_prongs', bodyLength: 0.62, finCount: 4, hasCapacitorRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Fin Stun Pod',
            values: { colorway: 'hazard_amber', warheadStyle: 'flash_dome', bodyLength: 0.54, finCount: 3, hasCapacitorRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_breach_operator', 'tactical_riot_shield', 'emp_shockwave_ring', 'tactical_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'arctic_ops'], 'tactical_slate');
    const warheadStyle = pick(options.warheadStyle, ['emp_prongs', 'flash_dome', 'breach_spike'], 'emp_prongs');
    const bodyLength = clamp(options.bodyLength, 0.46, 0.72, 0.58);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const hasCapacitorRing = options.hasCapacitorRing !== undefined ? Boolean(options.hasCapacitorRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, bodyLength, finCount, hasCapacitorRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: {
            body: '#485362', nose: '#2F6FD6', metal: '#3A414A',
            trim: '#D4A24C', grip: '#2B3038', glass: '#8FD3F4', glow: '#00E5FF'
        },
        hazard_amber: {
            body: '#525964', nose: '#D98B2B', metal: '#383F48',
            trim: '#E6B84C', grip: '#292E35', glass: '#9CE0FF', glow: '#FF9E2C'
        },
        arctic_ops: {
            body: '#D8E3EE', nose: '#2F6FD6', metal: '#5B6775',
            trim: '#B8C4D0', grip: '#39424D', glass: '#A2E3FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        rBody: 0.056 * S,
        rCollar: 0.066 * S,
        rNose: 0.048 * S,
        rTail: 0.044 * S,
        rRing: 0.074 * S,
        headLen: 0.145 * S,
        collarLen: 0.078 * S,
        finLen: 0.135 * S,
        finSpan: 0.068 * S
    });

    const matBody = makeMat('mat_stun_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matNose = makeMat('mat_stun_nose', 'primary_surface', {
        color: pal.nose, roughness: 0.40, metalness: 0.10,
        aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_stun_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_stun_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_stun_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_stun_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_stun_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        if (matByName.mat_stun_body) matByName.mat_stun_body.color.set(p.body);
        if (matByName.mat_stun_nose) matByName.mat_stun_nose.color.set(p.nose);
        if (matByName.mat_stun_metal) matByName.mat_stun_metal.color.set(p.metal);
        if (matByName.mat_stun_trim) matByName.mat_stun_trim.color.set(p.trim);
        if (matByName.mat_stun_grip) matByName.mat_stun_grip.color.set(p.grip);
        if (matByName.mat_stun_glass) matByName.mat_stun_glass.color.set(p.glass);
        if (matByName.mat_stun_core) {
            matByName.mat_stun_core.color.set(p.glow);
            setDayEmissive(matByName.mat_stun_core, p.glow, 0.45);
            setNightEmissive(matByName.mat_stun_core, p.glow, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const tailZ = -L.halfL + 0.03 * S;
    const collarZ = L.halfL - L.headLen - L.collarLen * 0.5;
    const noseBaseZ = L.halfL - L.headLen;
    let noseTipZ = noseBaseZ + L.headLen;

    // Stage 3: Stepped Main Canister Fuselage (watertight lathe, radial_y AO)
    const bodyGeo = makeLatheProfile([
        [0, tailZ],
        [L.rTail * 0.85, tailZ],
        [L.rTail, tailZ + 0.025 * S],
        [L.rBody * 0.90, tailZ + 0.065 * S],
        [L.rBody, tailZ + 0.095 * S],
        [L.rBody, collarZ - 0.03 * S],
        [L.rBody * 0.84, collarZ],
        [0, collarZ]
    ], 18);
    bodyGeo.rotateX(Math.PI * 0.5);
    const bodyMesh = markNamedPart(makeMesh('stun_main_canister', bodyGeo, matBody));
    spinPivot.add(bodyMesh);
    bodyGeo.dispose();

    // Stage 2: Stepped Thermal Collar & Cooling Vents
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarLen * 0.5],
        [L.rBody * 0.92, -L.collarLen * 0.5],
        [L.rCollar, -L.collarLen * 0.34],
        [L.rCollar * 1.03, 0],
        [L.rCollar * 0.96, L.collarLen * 0.36],
        [L.rNose * 1.04, L.collarLen * 0.5],
        [0, L.collarLen * 0.5]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('stun_thermal_collar', collarGeo, matMetal));
    collarMesh.position.set(0, 0, collarZ + L.collarLen * 0.5);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.044 * S, 0.018 * S, 0.004 * S, 0.009 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`stun_collar_vent_${i + 1}`, ventGeo, matTrim);
        vent.position.set(Math.cos(a) * (L.rCollar - 0.004 * S), Math.sin(a) * (L.rCollar - 0.004 * S), collarZ + L.collarLen * 0.5);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 1: Split Radome Warhead + Seeker Optic + Style-Specific Emitter Geometry
    const radomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNose * 1.02, 0],
        [L.rNose * 1.04, 0.032 * S],
        [L.rNose * 0.88, 0.068 * S],
        [L.rNose * 0.62, 0.095 * S],
        [0, 0.095 * S]
    ], 16));
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('stun_nose_radome', radomeGeo, matNose));
    radomeMesh.position.set(0, 0, noseBaseZ);
    spinPivot.add(radomeMesh);
    radomeGeo.dispose();

    const opticBezelGeo = makeRecessedPanel(0.046 * S, 0.046 * S, 0.024 * S, 0.007 * S, 0.012 * S, 0.003 * S);
    const opticBezel = markNamedPart(makeMesh('stun_seeker_bezel', opticBezelGeo, matMetal));
    opticBezel.position.set(0, 0, noseBaseZ + 0.092 * S);
    spinPivot.add(opticBezel);
    opticBezelGeo.dispose();

    const coreTipGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0.004 * S], [0.014 * S, 0.018 * S], [0.006 * S, 0.026 * S], [0, 0.028 * S]
    ], 12);
    coreTipGeo.rotateX(Math.PI * 0.5);
    const coreTip = markNamedPart(makeMesh('stun_emitter_core', coreTipGeo, matGlow, false));
    coreTip.position.set(0, 0, noseBaseZ + 0.092 * S);
    spinPivot.add(coreTip);
    coreTipGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.020 * S, 0.016 * S], [0.011 * S, 0.028 * S], [0, 0.032 * S]
    ], 14);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = markNamedPart(makeMesh('stun_seeker_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, 0, noseBaseZ + 0.096 * S);
    spinPivot.add(lensMesh);
    lensGeo.dispose();

    if (warheadStyle === 'emp_prongs') {
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.072 * S, 0.008 * S], [0.088 * S, 0.024 * S],
            [0.062 * S, 0.032 * S], [0.014 * S, 0.020 * S], [0, 0.018 * S]
        ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        const prongCount = 4;
        for (let i = 0; i < prongCount; i++) {
            const ang = (i / prongCount) * Math.PI * 2;
            const prong = makeMesh(`stun_emp_prong_${i + 1}`, prongGeo, matTrim);
            prong.rotation.order = 'ZYX';
            prong.rotation.set(0, 0, ang);
            prong.position.set(Math.cos(ang) * L.rNose * 0.62, Math.sin(ang) * L.rNose * 0.62, noseBaseZ + 0.056 * S);
            spinPivot.add(prong);
        }
        prongGeo.dispose();
        noseTipZ = noseBaseZ + 0.148 * S;
    } else if (warheadStyle === 'flash_dome') {
        const cageGeo = new THREE.TorusGeometry(0.036 * S, 0.0055 * S, 8, 16);
        const cageFront = makeMesh('stun_flash_cage_ring', cageGeo, matTrim);
        cageFront.position.set(0, 0, noseBaseZ + 0.118 * S);
        spinPivot.add(cageFront);
        cageGeo.dispose();

        const bumperGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.052 * S, 0.003 * S, 2, 2.3);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const bar = makeMesh(`stun_flash_guard_${i + 1}`, bumperGeo, matMetal);
            bar.position.set(Math.cos(a) * 0.036 * S, Math.sin(a) * 0.036 * S, noseBaseZ + 0.095 * S);
            spinPivot.add(bar);
        }
        bumperGeo.dispose();
        noseTipZ = noseBaseZ + 0.132 * S;
    } else {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.020 * S, 0.034 * S], [0.009 * S, 0.072 * S], [0, 0.088 * S]
        ], 6)), 0.16);
        spikeGeo.rotateX(Math.PI * 0.5);
        const spike = markNamedPart(makeMesh('stun_breach_spike', spikeGeo, matTrim));
        spike.position.set(0, 0, noseBaseZ + 0.095 * S);
        spinPivot.add(spike);
        spikeGeo.dispose();

        const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.048 * S, 0], [0.028 * S, 0.036 * S], [0.006 * S, 0.030 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S }));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const canard = makeMesh(`stun_breach_canard_${i + 1}`, canardGeo, matMetal);
            canard.rotation.order = 'ZYX';
            canard.rotation.set(0, 0, a);
            canard.position.set(Math.cos(a) * L.rNose * 0.80, Math.sin(a) * L.rNose * 0.80, noseBaseZ + 0.032 * S);
            spinPivot.add(canard);
        }
        canardGeo.dispose();
        noseTipZ = noseBaseZ + 0.184 * S;
    }

    // Stage 3 Detailing: Spiral Insulated Coil, Armor Bumper Ribs, Bolts & Tactical Stencil Decal
    const wrapStartZ = tailZ + 0.115 * S;
    const wrapEndZ = collarZ - 0.055 * S;
    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 6;
        const r = L.rBody + 0.003 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapStartZ + t * (wrapEndZ - wrapStartZ)]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('stun_insulated_coil', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const ribLen = Math.max(0.08 * S, (collarZ - tailZ) * 0.52);
    const ribGeo = makeRoundedBox(0.011 * S, 0.012 * S, ribLen, 0.003 * S, 2, 2.3);
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.009 * S, 6));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`stun_armor_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(a) * (L.rBody + 0.002 * S), Math.sin(a) * (L.rBody + 0.002 * S), (wrapStartZ + wrapEndZ) * 0.5);
        rib.rotation.z = a;
        spinPivot.add(rib);

        const bolt = makeMesh(`stun_collar_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(Math.cos(a) * (L.rCollar + 0.001 * S), Math.sin(a) * (L.rCollar + 0.001 * S), collarZ + L.collarLen * 0.18);
        bolt.rotation.z = a - Math.PI * 0.5;
        spinPivot.add(bolt);
    }
    ribGeo.dispose();
    boltGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rBody * 0.96, 0], [L.rBody * 1.12, 0.004 * S],
        [L.rBody * 1.12, 0.022 * S], [L.rBody * 0.96, 0.026 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, wrapStartZ - 0.016 * S], [2, wrapEndZ + 0.006 * S]]) {
        const band = makeMesh(`stun_clamping_band_${bi}`, bandGeo, matTrim);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const matStencil = makeCanvasDecal('mat_stun_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 18, 0);
            ctx2d.lineTo(sx + 18 + h * 0.24, h * 0.24);
            ctx2d.lineTo(sx + h * 0.24, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STUN-09', w * 0.5, h * 0.54, w * 0.88);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('NON-LETHAL EMP', w * 0.5, h * 0.82, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('stun_hazard_stencil', bodyMesh, matStencil, [0.052 * S, 0.088 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Optional Rotating Capacitor Ring (core_pivot)
    if (hasCapacitorRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarZ + L.collarLen * 0.5], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 20);
        corePivot.add(makeMesh('stun_capacitor_ring', ringGeo, matGlow, false));
        ringGeo.dispose();

        const cellGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.024 * S, 0.003 * S, 2, 2.2);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const cell = makeMesh(`stun_capacitor_cell_${i + 1}`, cellGeo, matMetal);
            cell.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
            cell.rotation.z = a;
            corePivot.add(cell);
        }
        cellGeo.dispose();
    }

    // Stage 4: Canted Stabilizer Fins + Recessed Thruster Bell & Safety Pull-Ring
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.finLen * 0.88, 0], [L.finLen, L.finSpan * 0.72],
        [L.finLen * 0.58, L.finSpan], [L.finLen * 0.24, L.finSpan * 0.62], [0.012 * S, 0.014 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    const hingeGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`stun_stabilizer_fin_${i + 1}`, finGeo, matMetal));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(Math.cos(ang) * L.rTail * 0.88, Math.sin(ang) * L.rTail * 0.88, tailZ + 0.012 * S);
        spinPivot.add(fin);

        const hinge = makeMesh(`stun_fin_hinge_${i + 1}`, hingeGeo, matTrim);
        hinge.position.set(Math.cos(ang) * L.rTail * 0.96, Math.sin(ang) * L.rTail * 0.96, tailZ + 0.036 * S);
        hinge.rotation.z = ang;
        spinPivot.add(hinge);
    }
    finGeo.dispose();
    hingeGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTail * 1.65, L.rTail * 1.65, 0.044 * S, 0.009 * S, 0.024 * S, 0.003 * S);
    const nozzle = markNamedPart(makeMesh('stun_thruster_bell', nozzleGeo, matMetal));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, tailZ - 0.014 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const chamberGeo = makeLatheProfile([
        [0, 0], [L.rTail * 0.42, 0.002 * S], [L.rTail * 0.36, 0.012 * S], [0, 0.016 * S]
    ], 12);
    chamberGeo.rotateX(-Math.PI * 0.5);
    const chamber = markNamedPart(makeMesh('stun_thruster_core', chamberGeo, matGlow, false));
    chamber.position.set(0, 0, tailZ - 0.008 * S);
    spinPivot.add(chamber);
    chamberGeo.dispose();

    const pinRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0032 * S, 6, 14);
    const pinRing = makeMesh('stun_safety_pull_ring', pinRingGeo, matTrim);
    pinRing.position.set(0, L.rTail * 0.98, tailZ - 0.006 * S);
    pinRing.rotation.y = Math.PI * 0.5;
    spinPivot.add(pinRing);
    pinRingGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailZ - 0.038 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stun_charge_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
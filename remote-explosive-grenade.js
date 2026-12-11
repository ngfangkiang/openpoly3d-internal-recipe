// Asset: remote_explosive_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Chibi Remote Explosive Grenade (4-Stage Precision Ordinance · +Z Flight Axis)
// Zeroed Rest Pose · Rotation-Invariant AO · Articulated Arming Lever & Pulsing Core Beacon

export const meta = {
    id: 'remote_explosive_grenade',
    name: 'Remote Explosive Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'remote_detonator', 'energy_core'],
    sceneTags: ['projectile', 'grenade', 'remote', 'explosive', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_amber', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.62, step: 0.02 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasRemoteAntenna: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Remote', values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.48, finCount: 4, hasRemoteAntenna: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher', values: { colorway: 'stealth_ops', accentColor: '', bodyLength: 0.40, finCount: 3, hasRemoteAntenna: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Demolition', values: { colorway: 'hazard_amber', accentColor: '', bodyLength: 0.62, finCount: 4, hasRemoteAntenna: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Night Beacon', values: { colorway: 'stealth_ops', accentColor: '#FF3B6B', bodyLength: 0.50, finCount: 4, hasRemoteAntenna: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Fin Hazard', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', bodyLength: 0.44, finCount: 3, hasRemoteAntenna: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_detonator_remote', 'emp_pulse_grenade', 'plasma_breach_charge', 'scifi_demolition_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_amber', 'stealth_ops'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.40, 0.62, 0.48);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const hasRemoteAntenna = options.hasRemoteAntenna !== undefined ? Boolean(options.hasRemoteAntenna) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finCount, hasRemoteAntenna, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper', rarity: 'epic'
    });

    const PALETTES = {
        tactical_olive: { hull: '#4A5D44', armor: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2E333B', nose: '#C93B4B', glow: '#FF3B6B' },
        hazard_amber: { hull: '#D48A2C', armor: '#363C45', metal: '#C4CFD9', brass: '#E2B44F', rubber: '#282C33', nose: '#3A414A', glow: '#FF9E2C' },
        stealth_ops: { hull: '#3B424D', armor: '#2A2F38', metal: '#9AA6B5', brass: '#7E8A99', rubber: '#20242B', nose: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const collarLen = 0.068 * S;
    const noseLen = 0.096 * S;
    const tailZ = -halfL + 0.032 * S;
    const hullStartZ = -halfL + 0.076 * S;
    const hullEndZ = halfL - 0.146 * S;
    const collarZ = hullEndZ - 0.012 * S;
    const noseZ = collarZ + collarLen - 0.010 * S;

    const L = strictLayout({
        S, len, halfL,
        rHull: 0.074 * S,
        rCollar: 0.080 * S,
        rNose: 0.060 * S,
        rTail: 0.072 * S,
        collarLen, noseLen,
        tailZ, hullStartZ, hullEndZ, collarZ, noseZ,
        noseTipZ: noseZ + noseLen,
        tailEndZ: tailZ - 0.034 * S,
        finCount, hasRemoteAntenna
    });

    const matHull = makeMat('mat_grenade_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.08,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matArmor = makeMat('mat_grenade_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.72, metalness: 0.06,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_grenade_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_grenade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54,
        hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_grenade_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'uniform'
    });
    const matNose = makeMat('mat_grenade_nose', 'cloth_accent', {
        color: pal.nose, roughness: 0.42, metalness: 0.10,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_grenade_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_grenade_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_grenade_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        const stripeW = w * 0.12;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 1.6, 0);
            ctx2d.lineTo(i * stripeW * 1.6 + stripeW, 0);
            ctx2d.lineTo(i * stripeW * 1.6 + stripeW - h * 0.26, h * 0.26);
            ctx2d.lineTo(i * stripeW * 1.6 - h * 0.26, h * 0.26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('REM-X7', w * 0.5, h * 0.64, w * 0.86);
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.fillRect(w * 0.12, h * 0.86, w * 0.76, h * 0.08);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grenade_hull) matByName.mat_grenade_hull.color.set(p.hull);
        if (matByName.mat_grenade_armor) matByName.mat_grenade_armor.color.set(p.armor);
        if (matByName.mat_grenade_metal) matByName.mat_grenade_metal.color.set(p.metal);
        if (matByName.mat_grenade_brass) matByName.mat_grenade_brass.color.set(p.brass);
        if (matByName.mat_grenade_rubber) matByName.mat_grenade_rubber.color.set(p.rubber);
        if (matByName.mat_grenade_nose) matByName.mat_grenade_nose.color.set(p.nose);
        if (matByName.mat_grenade_core) {
            matByName.mat_grenade_core.color.set(g);
            setDayEmissive(matByName.mat_grenade_core, g, 0.42);
            setNightEmissive(matByName.mat_grenade_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Segmented Main Charge Hull
    const hullLen = L.hullEndZ - L.hullStartZ;
    const hullGeo = makeLatheProfile([
        [0, L.hullStartZ],
        [L.rHull * 0.78, L.hullStartZ],
        [L.rHull * 0.94, L.hullStartZ + hullLen * 0.14],
        [L.rHull * 1.06, L.hullStartZ + hullLen * 0.34],
        [L.rHull * 0.98, L.hullStartZ + hullLen * 0.50],
        [L.rHull * 1.06, L.hullStartZ + hullLen * 0.66],
        [L.rHull * 0.92, L.hullStartZ + hullLen * 0.88],
        [L.rHull * 0.76, L.hullEndZ],
        [0, L.hullEndZ]
    ], 18);
    hullGeo.rotateX(Math.PI * 0.5);
    const mainHull = markNamedPart(makeMesh('grenade_main_hull', hullGeo, matHull));
    spinPivot.add(mainHull);
    hullGeo.dispose();

    const midHullZ = (L.hullStartZ + L.hullEndZ) * 0.5;
    const fragBlockGeo = makeRoundedBox(0.030 * S, 0.020 * S, hullLen * 0.24, 0.005 * S, 2, 2.3);
    for (const zOff of [-hullLen * 0.18, hullLen * 0.18]) {
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const blk = makeMesh(`grenade_frag_block_${zOff < 0 ? 'aft' : 'fwd'}_${i + 1}`, fragBlockGeo, matArmor);
            const rPos = L.rHull * 0.96;
            blk.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, midHullZ + zOff);
            blk.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(blk);
        }
    }
    fragBlockGeo.dispose();

    const ribGeo = makeRoundedBox(0.014 * S, 0.014 * S, hullLen * 0.86, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`grenade_cage_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(ang) * (L.rHull * 0.97), Math.sin(ang) * (L.rHull * 0.97), midHullZ);
        rib.rotation.z = ang;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const wirePts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 4;
        const r = L.rHull * 1.01;
        wirePts.push([Math.cos(ang) * r, Math.sin(ang) * r, midHullZ - hullLen * 0.07 + t * hullLen * 0.14]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0055 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('grenade_arming_wire', wireGeo, matRubber)));
    wireGeo.dispose();

    mountSurfaceDecal('grenade_hazard_decal_l', mainHull, matStencil, [0.068 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('grenade_hazard_decal_r', mainHull, matStencil, [0.068 * S, 0.036 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 2: Arming Collar, Cooling Vents, Core Beacon & Articulated Safety Lever
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHull * 0.72, 0],
        [L.rCollar * 1.04, L.collarLen * 0.24],
        [L.rCollar * 1.08, L.collarLen * 0.56],
        [L.rCollar * 0.92, L.collarLen * 0.85],
        [L.rNose * 0.95, L.collarLen],
        [0, L.collarLen]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('grenade_arming_collar', collarGeo, matMetal));
    collar.position.set(0, 0, L.collarZ);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.034 * S, 0.016 * S, 0.004 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`grenade_collar_vent_${i + 1}`, ventGeo, matArmor);
        vent.position.set(Math.cos(ang) * L.rCollar * 0.98, Math.sin(ang) * L.rCollar * 0.98, L.collarZ + L.collarLen * 0.45);
        vent.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [0, 0, L.collarZ + L.collarLen * 0.52], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCollar * 1.06, 0.0065 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('grenade_beacon_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const ledGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const led = makeMesh(`grenade_beacon_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.cos(ang) * L.rCollar * 1.12, Math.sin(ang) * L.rCollar * 1.12, 0);
        corePivot.add(led);
    }
    ledGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', spinPivot, [0, L.rCollar * 0.92, L.collarZ + L.collarLen * 0.72], {
        role: 'arming_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const leverHost = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.012 * S, 0], [0.010 * S, -0.022 * S],
        [-0.145 * S, -0.024 * S], [-0.155 * S, -0.004 * S], [-0.015 * S, 0.010 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const leverMesh = markNamedPart(makeMesh('grenade_safety_lever', leverGeo, matBrass));
    leverMesh.position.set(0, 0.016 * S, 0);
    leverHost.add(leverMesh);
    leverGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 8, 16);
    const pullRing = markNamedPart(makeMesh('grenade_pull_ring', pullRingGeo, matMetal));
    pullRing.position.set(0.026 * S, L.rCollar * 0.88, L.collarZ + L.collarLen * 0.68);
    pullRing.rotation.y = Math.PI * 0.35;
    spinPivot.add(pullRing);
    pullRingGeo.dispose();

    // Stage 1: Split Radome Nose, Optical Seeker Lens & Optional RF Transceiver Antennas
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNose * 1.02, 0],
        [L.rNose * 0.96, L.noseLen * 0.34],
        [L.rNose * 0.80, L.noseLen * 0.68],
        [L.rNose * 0.56, L.noseLen * 0.92],
        [L.rNose * 0.42, L.noseLen],
        [0, L.noseLen]
    ], 16));
    noseGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('grenade_nose_radome', noseGeo, matNose));
    noseCap.position.set(0, 0, L.noseZ);
    spinPivot.add(noseCap);
    noseGeo.dispose();

    const opticRecessGeo = makeRecessedPanel(0.044 * S, 0.044 * S, 0.022 * S, 0.006 * S, 0.010 * S, 0.003 * S);
    const opticRecess = markNamedPart(makeMesh('grenade_seeker_bezel', opticRecessGeo, matArmor));
    opticRecess.position.set(0, 0, L.noseTipZ - 0.010 * S);
    spinPivot.add(opticRecess);
    opticRecessGeo.dispose();

    const opticCoreGeo = new THREE.SphereGeometry(0.015 * S, 12, 10);
    const opticCore = markNamedPart(makeMesh('grenade_seeker_core', opticCoreGeo, matGlow, false));
    opticCore.position.set(0, 0, L.noseTipZ - 0.012 * S);
    spinPivot.add(opticCore);
    opticCoreGeo.dispose();

    const opticGlassGeo = new THREE.SphereGeometry(0.020 * S, 14, 10);
    const opticGlass = markNamedPart(makeMesh('grenade_seeker_dome', opticGlassGeo, matGlass, false));
    opticGlass.scale.set(1, 1, 0.62);
    opticGlass.position.set(0, 0, L.noseTipZ - 0.004 * S);
    spinPivot.add(opticGlass);
    opticGlassGeo.dispose();

    if (hasRemoteAntenna) {
        const antBaseGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.3);
        const antBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.056 * S, 0], [0.068 * S, 0.042 * S], [0.036 * S, 0.046 * S], [0.006 * S, 0.016 * S]
        ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        const tipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const base = makeMesh(`grenade_antenna_base_${idx + 1}`, antBaseGeo, matArmor);
            base.position.set(sgn * L.rNose * 0.88, 0, L.noseZ + L.noseLen * 0.36);
            spinPivot.add(base);

            const blade = markNamedPart(makeMesh(`grenade_antenna_blade_${idx + 1}`, antBladeGeo, matMetal));
            blade.rotation.order = 'ZYX';
            blade.rotation.set(0, 0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            blade.position.set(sgn * L.rNose * 0.84, 0, L.noseZ + L.noseLen * 0.20);
            spinPivot.add(blade);

            const tip = makeMesh(`grenade_antenna_tip_${idx + 1}`, tipGeo, matGlow, false);
            tip.position.set(sgn * (L.rNose * 0.84 + 0.044 * S), 0, L.noseZ + L.noseLen * 0.20 + 0.058 * S);
            spinPivot.add(tip);
        }
        antBaseGeo.dispose();
        antBladeGeo.dispose();
        tipGeo.dispose();

        const magRingGeo = new THREE.TorusGeometry(L.rTail * 0.92, 0.0075 * S, 8, 18);
        const magRing = markNamedPart(makeMesh('grenade_magnetic_ring', magRingGeo, matBrass));
        magRing.position.set(0, 0, L.tailZ - 0.006 * S);
        spinPivot.add(magRing);
        magRingGeo.dispose();
    }

    // Stage 4: Magnetic Anchor Skirt, Helical Stabilizer Fins & Recessed Tail Base
    const skirtLen = L.hullStartZ - L.tailZ + 0.012 * S;
    const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTail * 0.78, 0],
        [L.rTail * 1.02, skirtLen * 0.30],
        [L.rTail * 1.04, skirtLen * 0.72],
        [L.rHull * 0.84, skirtLen],
        [0, skirtLen]
    ], 16));
    skirtGeo.rotateX(Math.PI * 0.5);
    const tailSkirt = markNamedPart(makeMesh('grenade_tail_skirt', skirtGeo, matArmor));
    tailSkirt.position.set(0, 0, L.tailZ);
    spinPivot.add(tailSkirt);
    skirtGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.095 * S, 0], [0.088 * S, 0.032 * S],
        [0.032 * S, 0.052 * S], [0.004 * S, 0.040 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const lugGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`grenade_stabilizer_fin_${i + 1}`, finGeo, matMetal));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(Math.cos(ang) * L.rTail * 0.82, Math.sin(ang) * L.rTail * 0.82, L.tailZ + 0.006 * S);
        spinPivot.add(fin);

        const lug = makeMesh(`grenade_clamp_lug_${i + 1}`, lugGeo, matRubber);
        const lugAng = ang + Math.PI / finCount;
        lug.position.set(Math.cos(lugAng) * L.rTail * 0.92, Math.sin(lugAng) * L.rTail * 0.92, L.tailZ + 0.012 * S);
        lug.rotation.z = lugAng - Math.PI * 0.5;
        spinPivot.add(lug);
    }
    finGeo.dispose();
    lugGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTail * 1.18, L.rTail * 1.18, 0.038 * S, 0.010 * S, 0.018 * S, 0.004 * S);
    const tailNozzle = markNamedPart(makeMesh('grenade_tail_anchor', nozzleGeo, matMetal));
    tailNozzle.rotation.y = Math.PI;
    tailNozzle.position.set(0, 0, L.tailZ - 0.014 * S);
    spinPivot.add(tailNozzle);
    nozzleGeo.dispose();

    const tailCoreGeo = new THREE.CylinderGeometry(L.rTail * 0.34, L.rTail * 0.34, 0.010 * S, 12);
    tailCoreGeo.rotateX(Math.PI * 0.5);
    const tailCore = markNamedPart(makeMesh('grenade_tail_emitter', tailCoreGeo, matGlow, false));
    tailCore.position.set(0, 0, L.tailZ - 0.016 * S);
    spinPivot.add(tailCore);
    tailCoreGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailEndZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grenade_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
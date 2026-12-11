// Asset: tactical_smoke_charge | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (4-Stage Precision Ordnance) | Rig: projectile_flight

export const meta = {
    id: 'tactical_smoke_charge',
    name: 'Tactical Smoke Charge',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'ordnance', 'tactical', 'smoke', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'urban_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasStatusRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Charge', values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.56, finCount: 4, hasStatusRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Smoke Canister', values: { colorway: 'urban_slate', accentColor: '', bodyLength: 0.44, finCount: 3, hasStatusRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Dispersal Ordnance', values: { colorway: 'hazard_amber', accentColor: '', bodyLength: 0.72, finCount: 6, hasStatusRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Armed Charge', values: { colorway: 'urban_slate', accentColor: '#00E5FF', bodyLength: 0.60, finCount: 4, hasStatusRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Six-Fin Hazard Charge', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bodyLength: 0.52, finCount: 6, hasStatusRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_emp_grenade', 'scifi_recon_drone', 'tactical_ammo_crate', 'scifi_trooper_chibi'],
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

    const colorway = pick(options.colorway, ['tactical_olive', 'urban_slate', 'hazard_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.44, 0.72, 0.56);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasStatusRing = options.hasStatusRing !== undefined ? Boolean(options.hasStatusRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finCount, hasStatusRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        tactical_olive: { hull: '#465847', nose: '#2E343B', grip: '#252930', metal: '#A8B4C0', brass: '#D4A24C', stripe: '#F0B429', glow: '#00E5FF' },
        urban_slate: { hull: '#4E5866', nose: '#2B313A', grip: '#22272E', metal: '#B8C4D0', brass: '#C79B4B', stripe: '#E85D4A', glow: '#38BDF8' },
        hazard_amber: { hull: '#C98A2B', nose: '#333942', grip: '#262A32', metal: '#B4BFC9', brass: '#E2B44F', stripe: '#22272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        rBody: 0.056 * S,
        rCollar: 0.068 * S,
        rNoseTip: 0.022 * S,
        noseLen: 0.14 * S,
        collarLen: 0.064 * S,
        finLen: 0.135 * S,
        finSpan: 0.072 * S,
        canardLen: 0.062 * S,
        canardSpan: 0.036 * S,
        nozzleLen: 0.056 * S
    });

    const matHull = makeMat('mat_smoke_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.12, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matNose = makeMat('mat_smoke_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.44, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_smoke_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_smoke_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_smoke_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'uniform'
    });
    const matOptic = makeMat('mat_smoke_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_smoke_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoke_hull) matByName.mat_smoke_hull.color.set(p.hull);
        if (matByName.mat_smoke_nose) matByName.mat_smoke_nose.color.set(p.nose);
        if (matByName.mat_smoke_grip) matByName.mat_smoke_grip.color.set(p.grip);
        if (matByName.mat_smoke_metal) matByName.mat_smoke_metal.color.set(p.metal);
        if (matByName.mat_smoke_brass) matByName.mat_smoke_brass.color.set(p.brass);
        if (matByName.mat_smoke_core) {
            matByName.mat_smoke_core.color.set(g);
            setDayEmissive(matByName.mat_smoke_core, g, 0.42);
            setNightEmissive(matByName.mat_smoke_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const tailBaseZ = -L.halfL + L.nozzleLen;
    const noseBaseZ = L.halfL - L.noseLen;
    const noseTipZ = L.halfL;
    const fwdCollarZ = noseBaseZ - L.collarLen * 0.45;
    const aftCollarZ = tailBaseZ + L.collarLen * 0.65;

    // 1. Primary Canister Hull (Stepped tactical canister with waist taper)
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, tailBaseZ],
        [L.rBody * 0.86, tailBaseZ],
        [L.rBody * 0.96, tailBaseZ + 0.025 * S],
        [L.rBody * 1.02, aftCollarZ + 0.03 * S],
        [L.rBody * 0.92, -0.02 * S],
        [L.rBody * 0.92, 0.03 * S],
        [L.rBody * 1.04, fwdCollarZ - 0.025 * S],
        [L.rBody * 0.95, noseBaseZ],
        [0, noseBaseZ]
    ], 18), 0.14);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('smoke_canister_hull', hullGeo, matHull));
    spinPivot.add(hullMesh);
    hullGeo.dispose();

    // 2. Stage 1: Split Tactical Nose Radome + Recessed Seeker/Timer Optic + Forward Canards
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.98, 0],
        [L.rBody * 0.96, L.noseLen * 0.24],
        [L.rBody * 0.78, L.noseLen * 0.54],
        [L.rBody * 0.56, L.noseLen * 0.82],
        [L.rNoseTip * 1.15, L.noseLen * 0.96],
        [0, L.noseLen * 0.96]
    ], 16), 0.16);
    noseGeo.rotateX(Math.PI * 0.5);
    const noseMesh = markNamedPart(makeMesh('smoke_nose_radome', noseGeo, matNose));
    noseMesh.position.set(0, 0, noseBaseZ - 0.008 * S);
    spinPivot.add(noseMesh);
    noseGeo.dispose();

    const noseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.62, 0],
        [L.rBody * 0.66, 0.012 * S],
        [L.rBody * 0.52, 0.024 * S],
        [0, 0.024 * S]
    ], 14), 0.14);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('smoke_nose_cap_ring', noseCapGeo, matBrass));
    noseCap.position.set(0, 0, noseBaseZ + L.noseLen * 0.68);
    spinPivot.add(noseCap);
    noseCapGeo.dispose();

    const opticHousingGeo = makeRecessedPanel(
        L.rNoseTip * 2.1, L.rNoseTip * 2.1, 0.028 * S, 0.005 * S, 0.012 * S, 0.003 * S, { face: '+z' }
    );
    const opticHousing = markNamedPart(makeMesh('smoke_nose_optic_housing', opticHousingGeo, matMetal));
    opticHousing.position.set(0, 0, noseTipZ - 0.014 * S);
    spinPivot.add(opticHousing);
    opticHousingGeo.dispose();

    const opticLensGeo = new THREE.SphereGeometry(L.rNoseTip * 0.68, 12, 10);
    opticLensGeo.scale(1, 1, 0.55);
    const opticLens = markNamedPart(makeMesh('smoke_nose_optic_lens', opticLensGeo, matOptic, false));
    opticLens.position.set(0, 0, noseTipZ - 0.006 * S);
    spinPivot.add(opticLens);
    opticLensGeo.dispose();

    const opticCoreGeo = new THREE.SphereGeometry(L.rNoseTip * 0.40, 10, 8);
    const opticCore = makeMesh('smoke_nose_optic_emitter', opticCoreGeo, matGlow, false);
    opticCore.position.set(0, 0, noseTipZ - 0.012 * S);
    spinPivot.add(opticCore);
    opticCoreGeo.dispose();

    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.canardLen, 0], [L.canardLen * 0.42, L.canardSpan], [0.006 * S, L.canardSpan * 0.72]
    ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.14);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const canard = makeMesh(`smoke_canard_${i + 1}`, canardGeo, matMetal);
        canard.rotation.order = 'ZYX';
        canard.rotation.set(0, 0.05, ang);
        canard.position.set(-Math.sin(ang) * L.rBody * 0.76, Math.cos(ang) * L.rBody * 0.76, noseBaseZ + 0.012 * S);
        spinPivot.add(canard);
    }
    canardGeo.dispose();

    // 3. Stage 2: Sculpted Collars + Recessed Smoke-Discharge Vents + Clamp Hardware
    const fwdCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.92, 0],
        [L.rCollar * 1.04, L.collarLen * 0.22],
        [L.rCollar * 1.08, L.collarLen * 0.72],
        [L.rBody * 0.96, L.collarLen],
        [0, L.collarLen]
    ], 16), 0.16);
    fwdCollarGeo.rotateX(Math.PI * 0.5);
    const fwdCollar = markNamedPart(makeMesh('smoke_fwd_collar', fwdCollarGeo, matMetal));
    fwdCollar.position.set(0, 0, fwdCollarZ - L.collarLen * 0.5);
    spinPivot.add(fwdCollar);
    fwdCollarGeo.dispose();

    const aftCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.90, 0],
        [L.rCollar * 1.02, L.collarLen * 0.28],
        [L.rCollar * 1.02, L.collarLen * 0.76],
        [L.rBody * 0.94, L.collarLen],
        [0, L.collarLen]
    ], 16), 0.16);
    aftCollarGeo.rotateX(Math.PI * 0.5);
    const aftCollar = markNamedPart(makeMesh('smoke_aft_collar', aftCollarGeo, matMetal));
    aftCollar.position.set(0, 0, aftCollarZ - L.collarLen * 0.5);
    spinPivot.add(aftCollar);
    aftCollarGeo.dispose();

    const ventGeo = makeRecessedPanel(
        0.022 * S, 0.026 * S, 0.044 * S, 0.005 * S, 0.011 * S, 0.002 * S, { face: '+x' }
    );
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = markNamedPart(makeMesh(`smoke_discharge_vent_${i + 1}`, ventGeo, matNose));
        vent.position.set(Math.cos(ang) * (L.rCollar - 0.003 * S), Math.sin(ang) * (L.rCollar - 0.003 * S), fwdCollarZ);
        vent.rotation.set(0, 0, ang);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const boltGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bolt = makeMesh(`smoke_clamp_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rCollar + 0.002 * S), Math.sin(ang) * (L.rCollar + 0.002 * S), aftCollarZ);
        bolt.rotation.set(0, 0, ang);
        spinPivot.add(bolt);
    }
    boltGeo.dispose();

    // 4. Stage 3: Tactical Grip Conduit Wrap, Longitudinal Bumper Ribs, Arming Pull-Ring & 512px Stencils
    const wrapStartZ = aftCollarZ + L.collarLen * 0.45;
    const wrapEndZ = fwdCollarZ - L.collarLen * 0.45;
    const wrapSpan = Math.max(0.08 * S, wrapEndZ - wrapStartZ);
    const wrapPts = [];
    for (let k = 0; k <= 28; k++) {
        const t = k / 28;
        const ang = t * Math.PI * 6;
        const rWrap = L.rBody * 0.96 + 0.004 * S;
        wrapPts.push([Math.cos(ang) * rWrap, Math.sin(ang) * rWrap, wrapStartZ + t * wrapSpan]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 28, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('smoke_grip_wrap', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const ribGeo = makeRoundedBox(0.012 * S, 0.012 * S, wrapSpan + 0.04 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`smoke_hull_rib_${i + 1}`, ribGeo, matGrip);
        rib.position.set(
            Math.cos(ang) * (L.rBody + 0.002 * S),
            Math.sin(ang) * (L.rBody + 0.002 * S),
            (wrapStartZ + wrapEndZ) * 0.5
        );
        rib.rotation.set(0, 0, ang);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Hero Asymmetry: External Arming Pull-Ring Bail on +X Aft Collar
    const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16);
    const bail = markNamedPart(makeMesh('smoke_arming_pull_ring', bailGeo, matBrass));
    bail.position.set(L.rCollar + 0.016 * S, 0, aftCollarZ - 0.01 * S);
    bail.rotation.set(Math.PI * 0.5, 0.25, 0);
    spinPivot.add(bail);
    bailGeo.dispose();

    const matStencil = makeCanvasDecal('mat_smoke_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stripe;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 22 - h * 0.35, h * 0.26);
            ctx2d.lineTo(sx - h * 0.35, h * 0.26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMK-04', w * 0.5, h * 0.58, w * 0.88);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(w * 0.08, h * 0.82, w * 0.84, h * 0.10);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.14 });
    mountSurfaceDecal('smoke_hazard_decal_top', hullMesh, matStencil, [0.064 * S, 0.11 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('smoke_hazard_decal_bot', hullMesh, matStencil, [0.064 * S, 0.11 * S], {
        face: '-y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // 5. Stage 4: Canted Rear Stabilizer Fins + Recessed Propellant/Smoke Discharge Nozzle
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.finLen, 0], [L.finLen * 0.72, L.finSpan * 0.82],
        [L.finLen * 0.24, L.finSpan], [0.008 * S, L.finSpan * 0.78]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.16);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`smoke_stabilizer_fin_${i + 1}`, finGeo, matMetal));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0, 0.07, ang);
        fin.position.set(
            -Math.sin(ang) * L.rBody * 0.86,
            Math.cos(ang) * L.rBody * 0.86,
            tailBaseZ + 0.006 * S
        );
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const nozzleHousingGeo = makeRecessedPanel(
        L.rBody * 1.56, L.rBody * 1.56, L.nozzleLen, 0.012 * S, 0.026 * S, 0.005 * S, { face: '-z' }
    );
    const nozzleHousing = markNamedPart(makeMesh('smoke_thruster_bell', nozzleHousingGeo, matNose));
    nozzleHousing.position.set(0, 0, tailBaseZ - L.nozzleLen * 0.42);
    spinPivot.add(nozzleHousing);
    nozzleHousingGeo.dispose();

    const ignitionCoreGeo = new THREE.CylinderGeometry(L.rBody * 0.42, L.rBody * 0.34, 0.018 * S, 12);
    ignitionCoreGeo.rotateX(Math.PI * 0.5);
    const ignitionCore = markNamedPart(makeMesh('smoke_ignition_core', ignitionCoreGeo, matGlow, false));
    ignitionCore.position.set(0, 0, tailBaseZ - L.nozzleLen * 0.52);
    spinPivot.add(ignitionCore);
    ignitionCoreGeo.dispose();

    // 6. Optional Articulated Status/Countdown Energy Ring (core_pivot)
    if (hasStatusRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, fwdCollarZ + 0.006 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const statusRingGeo = new THREE.TorusGeometry(L.rCollar + 0.012 * S, 0.0065 * S, 8, 20);
        corePivot.add(makeMesh('smoke_status_ring', statusRingGeo, matGlow, false));
        statusRingGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const node = makeMesh(`smoke_status_node_${i + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * (L.rCollar + 0.022 * S), Math.sin(ang) * (L.rCollar + 0.022 * S), 0);
            corePivot.add(node);
        }
        nodeGeo.dispose();
    }

    // 7. Standard Projectile Sockets & Analytical Capsule Collider
    addSocket('nose_hit', animGroup, [0, 0, noseTipZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailBaseZ - L.nozzleLen * 0.92], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, {
        name: 'col_smoke_charge_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile'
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
// Asset: horseshoe_magnet_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Sub-Category: icon_typography
// Silhouette: Chunky vinyl_chibi U-magnet with brushed steel N/S poles, recessed bays, flux arcs & optional plinth

export const meta = {
    id: 'horseshoe_magnet_icon',
    name: 'Horseshoe Magnet Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'magnet', 'horseshoe', 'physics', 'attraction', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'saas_cobalt', 'neon_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        fieldArcCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Crimson Icon', values: { colorway: 'classic_crimson', accentColor: '', extrudeDepth: 0.22, fieldArcCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Magnet', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.16, fieldArcCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Flux Showcase', values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', extrudeDepth: 0.30, fieldArcCount: 5, hasPedestal: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Cyber Flux', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', extrudeDepth: 0.24, fieldArcCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Cobalt Flux', values: { colorway: 'saas_cobalt', accentColor: '#FF3B6B', extrudeDepth: 0.20, fieldArcCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lightning_bolt_icon', 'compass_needle_icon', 'battery_charge_icon', 'atom_orbit_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'saas_cobalt', 'neon_cyber'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const fieldArcCount = clampInt(options.fieldArcCount, 0, 5, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, fieldArcCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        classic_crimson: { body: '#C93B4B', steel: '#C8D2DC', trim: '#2A2F3A', brass: '#D4A24C', glow: '#00E5FF' },
        saas_cobalt: { body: '#2F6FD6', steel: '#DCE4EC', trim: '#232A36', brass: '#D4A24C', glow: '#38BDF8' },
        neon_cyber: { body: '#3A315A', steel: '#B8C4D0', trim: '#1B1E28', brass: '#E0A84B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOuter = 0.35 * S;
    const rInner = 0.165 * S;
    const armW = rOuter - rInner;
    const armMidX = (rOuter + rInner) * 0.5;
    const legH = 0.26 * S;
    const poleH = 0.20 * S;
    const plinthH = hasPedestal ? 0.14 * S : 0;
    const cradleH = hasPedestal ? 0.12 * S : 0;
    const magBottomY = hasPedestal ? (plinthH + cradleH - 0.025 * S) : -(rOuter + (legH + poleH) * 0.5) * 0.55;
    const arcCenterY = magBottomY + rOuter;
    const legTopY = arcCenterY + legH;
    const poleCenterY = legTopY + poleH * 0.5 - 0.014 * S;
    const poleTopY = legTopY + poleH - 0.014 * S;
    const magDepth = extrudeDepth * S;

    const L = strictLayout({
        S,
        rOuter,
        rInner,
        armW,
        armMidX,
        legH,
        poleH,
        magDepth,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.52 * S,
        cradleH,
        magBottomY,
        arcCenterY,
        legTopY,
        poleCenterY,
        poleTopY,
        coreY: arcCenterY + legH * 0.45,
        topAnchorY: poleTopY + (fieldArcCount > 0 ? 0.26 * S : 0.16 * S)
    });

    const matBody = makeMat('mat_magnet_enamel', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_trim_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_flux_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_magnet_enamel) matByName.mat_magnet_enamel.color.set(p.body);
        if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
        if (matByName.mat_trim_dark) matByName.mat_trim_dark.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_flux_glow) {
            matByName.mat_flux_glow.color.set(g);
            setDayEmissive(matByName.mat_flux_glow, g, 0.40);
            setNightEmissive(matByName.mat_flux_glow, g, 1.45);
        }
    });

    // Primary U-shaped horseshoe body via smooth beveled extrusion
    const uPts = [];
    const outerSteps = lodSeg(18, 12);
    const innerSteps = lodSeg(14, 10);
    uPts.push([-L.rOuter, L.legTopY]);
    for (let i = 0; i <= outerSteps; i++) {
        const a = Math.PI + (i / outerSteps) * Math.PI;
        uPts.push([Math.cos(a) * L.rOuter, L.arcCenterY + Math.sin(a) * L.rOuter]);
    }
    uPts.push([L.rOuter, L.legTopY]);
    uPts.push([L.rInner, L.legTopY]);
    for (let i = 0; i <= innerSteps; i++) {
        const a = Math.PI * 2 - (i / innerSteps) * Math.PI;
        uPts.push([Math.cos(a) * L.rInner, L.arcCenterY + Math.sin(a) * L.rInner]);
    }
    uPts.push([-L.rInner, L.legTopY]);

    const uBodyGeo = makeBeveledExtrude(uPts, L.magDepth, 0.026 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const uBodyMesh = markNamedPart(makeMesh('magnet_u_body', uBodyGeo, matBody));
    animGroup.add(uBodyMesh);

    // Brushed steel pole tips, stepped separator collars, top contact caps & inner emitter lenses
    const poleGeo = makeRoundedBox(L.armW * 1.04, L.poleH, L.magDepth * 1.04, 0.022 * S, 3, 2.55);
    const collarGeo = makeRoundedBox(L.armW * 1.10, 0.030 * S, L.magDepth * 1.10, 0.010 * S, 2, roleProfile.smoothness);
    const capGeo = makeRoundedBox(L.armW * 0.84, 0.022 * S, L.magDepth * 0.84, 0.008 * S, 2, roleProfile.smoothness);
    const lensGeo = makeRoundedBox(0.018 * S, L.poleH * 0.44, L.magDepth * 0.44, 0.006 * S, 2, 2.4);

    const poleMeshes = {};
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const px = sx * L.armMidX;
        const poleMesh = markNamedPart(makeMesh(`magnet_pole_tip_${side}`, poleGeo, matSteel));
        poleMesh.position.set(px, L.poleCenterY, 0);
        animGroup.add(poleMesh);
        poleMeshes[side] = poleMesh;

        const collar = makeMesh(`magnet_collar_${side}`, collarGeo, matTrim);
        collar.position.set(px, L.legTopY - 0.004 * S, 0);
        animGroup.add(collar);

        const cap = makeMesh(`magnet_pole_cap_${side}`, capGeo, matBrass);
        cap.position.set(px, L.poleTopY + 0.005 * S, 0);
        animGroup.add(cap);

        const lens = makeMesh(`magnet_pole_lens_${side}`, lensGeo, matGlow, false);
        lens.position.set(px - sx * (L.armW * 0.52 + 0.003 * S), L.poleCenterY, 0);
        animGroup.add(lens);
    }
    poleGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    lensGeo.dispose();

    // Crisp 512px N / S polarity decals on front faces of steel poles
    const makePolarityDecal = (matName, letter, subColor) => makeCanvasDecal(matName, (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#141923';
        ctx2d.beginPath();
        ctx2d.roundRect(42, 42, w - 84, h - 84, 56);
        ctx2d.fill();
        ctx2d.strokeStyle = subColor;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = '900 250px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(letter, w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.25, metalness: 0.12 });

    const matDecalN = makePolarityDecal('mat_pole_decal_n', 'N', '#E5484D');
    const matDecalS = makePolarityDecal('mat_pole_decal_s', 'S', '#3B82F6');
    const decalSize = Math.min(L.armW * 0.72, L.poleH * 0.72);
    mountSurfaceDecal('magnet_decal_n', poleMeshes.l, matDecalN, [decalSize, decalSize], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('magnet_decal_s', poleMeshes.r, matDecalS, [decalSize, decalSize], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front & rear recessed sandwich panels + rear spine plate for 360-degree visual depth
    const frontRecessGeo = makeRecessedPanel(L.armW * 0.64, L.legH * 0.68, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S);
    const rearVentGeo = makeRecessedPanel(L.armW * 0.66, L.legH * 0.64, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S);
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const px = sx * L.armMidX;
        const py = L.arcCenterY + L.legH * 0.44;
        const frontRec = makeMesh(`magnet_arm_recess_f${side}`, frontRecessGeo, matTrim);
        frontRec.position.set(px, py, L.magDepth * 0.5 - 0.004 * S);
        animGroup.add(frontRec);

        const rearVent = makeMesh(`magnet_arm_vent_b${side}`, rearVentGeo, matTrim);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(px, py, -L.magDepth * 0.5 + 0.004 * S);
        animGroup.add(rearVent);
    }
    frontRecessGeo.dispose();
    rearVentGeo.dispose();

    const rearSpine = markNamedPart(makeMesh('magnet_rear_spine', makeRoundedBox(L.rInner * 1.55, L.armW * 0.58, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness), matTrim));
    rearSpine.position.set(0, L.arcCenterY - (L.rOuter + L.rInner) * 0.5, -L.magDepth * 0.5 - 0.006 * S);
    animGroup.add(rearSpine);

    const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#171C26';
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FLUX-1000G', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('magnet_rear_spec_decal', rearSpine, matRearSpec, [L.rInner * 1.24, L.armW * 0.42], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side grip ribs & chunky brass rivets (1.5x vinyl hardware detailing)
    const ribGeo = makeRoundedBox(0.024 * S, 0.038 * S, L.magDepth * 0.62, 0.008 * S, 2, 2.4);
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        for (let i = 0; i < 2; i++) {
            const rib = makeMesh(`magnet_side_rib_${side}_${i}`, ribGeo, matTrim);
            rib.position.set(sx * (L.rOuter + 0.006 * S), L.arcCenterY + (0.06 + i * 0.09) * S, 0);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.016 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetAngles = [-Math.PI * 0.72, -Math.PI * 0.28];
    const rMid = (L.rOuter + L.rInner) * 0.5;
    for (const [side, ang] of [['l', rivetAngles[0]], ['r', rivetAngles[1]]]) {
        const rx = Math.cos(ang) * rMid;
        const ry = L.arcCenterY + Math.sin(ang) * rMid;
        for (const [faceTag, sz] of [['f', 1], ['b', -1]]) {
            const rivet = makeMesh(`magnet_rivet_${faceTag}${side}`, rivetGeo, matBrass);
            rivet.position.set(rx, ry, sz * (L.magDepth * 0.5 + 0.003 * S));
            animGroup.add(rivet);
        }
    }
    for (let i = 0; i < 3; i++) {
        const rearRiv = makeMesh(`magnet_rear_rivet_${i}`, rivetGeo, matBrass);
        rearRiv.position.set((i - 1) * (0.09 * S), L.arcCenterY - rMid - 0.042 * S, -L.magDepth * 0.5 - 0.002 * S);
        animGroup.add(rearRiv);
    }
    rivetGeo.dispose();

    // Floating magnetic core crystal inside the U-cavity (standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('magnet_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreRingGeo = new THREE.TorusGeometry(0.105 * S, 0.012 * S, 8, 20);
    const coreRing = makeMesh('magnet_core_ring', coreRingGeo, matBrass, false);
    coreRing.rotation.set(Math.PI * 0.35, 0, Math.PI * 0.14);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreGem, coreRing);
    coreRingGeo.dispose();

    // Parametric magnetic field flux arcs & orbiting flux pips
    if (fieldArcCount > 0) {
        const spanHalfX = L.rInner + 0.010 * S;
        for (let i = 0; i < fieldArcCount; i++) {
            const frac = fieldArcCount === 1 ? 0.5 : i / (fieldArcCount - 1);
            const zOff = (frac - 0.5) * L.magDepth * 0.62;
            const archLift = (0.07 + Math.sin(frac * Math.PI) * 0.085 + (i % 2) * 0.025) * S;
            const yBase = L.poleCenterY + (frac - 0.5) * L.poleH * 0.42;
            const pts = [
                [-spanHalfX, yBase, zOff * 0.4],
                [-spanHalfX * 0.52, yBase + archLift * 0.85, zOff],
                [0, yBase + archLift, zOff * 1.15],
                [spanHalfX * 0.52, yBase + archLift * 0.85, zOff],
                [spanHalfX, yBase, zOff * 0.4]
            ];
            const arcGeo = makeTaperedTube(pts, [0.008 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.008 * S], lodSeg(16, 10), 8, {
                profile: 'round', capEnds: true
            });
            const arcMesh = makeMesh(`magnet_flux_arc_${i}`, arcGeo, matGlow, false);
            arcMesh.userData.allowFloat = true;
            animGroup.add(arcMesh);
        }

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.poleTopY + 0.08 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const rOrbit = L.armMidX * 0.86;
        const orbitRingGeo = new THREE.TorusGeometry(rOrbit, 0.011 * S, 8, 24);
        const orbitRing = makeMesh('magnet_orbit_ring', orbitRingGeo, matBrass, false);
        orbitRing.rotation.x = Math.PI * 0.44;
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitRingGeo.dispose();

        const pipCount = Math.min(fieldArcCount, 4);
        const pipGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
        for (let p = 0; p < pipCount; p++) {
            const ang = (p / pipCount) * Math.PI * 2;
            const pip = makeMesh(`magnet_orbit_pip_${p}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * 0.04 * S, Math.sin(ang) * rOrbit);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // Optional matte rubberized showcase pedestal, contoured yoke cradle & front telemetry plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const [sxTag, sx] of [['l', -1], ['r', 1]]) {
            for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
                const foot = makeMesh(`showcase_foot_${sxTag}_${szTag}`, footGeo, matSteel);
                foot.position.set(sx * L.plinthW * 0.39, 0.013 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleBase = markNamedPart(makeMesh('showcase_cradle_base', makeRoundedBox(0.32 * S, L.cradleH, L.magDepth * 1.18, 0.020 * S, 2, roleProfile.smoothness), matSteel));
        cradleBase.position.set(0, L.plinthH + L.cradleH * 0.5 - 0.010 * S, 0);
        animGroup.add(cradleBase);

        const cheekGeo = makeRoundedBox(0.052 * S, L.cradleH * 1.05, L.magDepth * 1.24, 0.012 * S, 2, roleProfile.smoothness);
        for (const [side, sx] of [['l', -1], ['r', 1]]) {
            const cheek = makeMesh(`showcase_cradle_cheek_${side}`, cheekGeo, matBrass);
            cheek.position.set(sx * 0.145 * S, L.plinthH + L.cradleH * 0.65, 0);
            cheek.rotation.z = -sx * 0.24;
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#11161F';
            ctx2d.beginPath();
            ctx2d.roundRect(10, 10, w - 20, h - 20, 20);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.stroke();
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAGNETIC UI', w * 0.5, h * 0.52, w * 0.82);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_magnet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    const pivotMode = hasPedestal ? 'bottom-center' : 'center';
    const alignMode = hasPedestal ? 'auto-bottom' : 'locked';

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: pivotMode,
        shading: meta.shading,
        alignMode,
        rigMetrics: {}
    });
}
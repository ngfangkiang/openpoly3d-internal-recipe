// Asset: deep_sea_research_pod | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'deep_sea_research_pod',
    name: 'Deep Sea Research Pod',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_machinery', 'night_windows', 'pipe_ports'],
    sceneTags: ['underwater', 'submersible', 'research', 'pod', 'bathysphere', 'habitat', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'arctic_research', 'trench_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.3, max: 3.3, step: 0.25 },
        hasManipulatorArm: { type: 'boolean', group: 'structure', default: true },
        hasSideThrusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Yellow Explorer',
            values: { colorway: 'abyssal_yellow', accentColor: '', hullLength: 2.8, hasManipulatorArm: true, hasSideThrusters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arctic Pod',
            values: { colorway: 'arctic_research', accentColor: '', hullLength: 2.3, hasManipulatorArm: false, hasSideThrusters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Trench Habitat',
            values: { colorway: 'trench_orange', accentColor: '', hullLength: 3.3, hasManipulatorArm: true, hasSideThrusters: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Abyssal Scan',
            values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', hullLength: 2.8, hasManipulatorArm: true, hasSideThrusters: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Long Survey Station',
            values: { colorway: 'arctic_research', accentColor: '#FF9E2C', hullLength: 3.05, hasManipulatorArm: false, hasSideThrusters: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['abyssal_hydrothermal_vent', 'deep_sea_rov_drone', 'underwater_airlock_tunnel', 'bioluminescent_coral_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_yellow', 'arctic_research', 'trench_orange'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 2.3, 3.3, 2.8);
    const hasManipulatorArm = options.hasManipulatorArm !== undefined ? Boolean(options.hasManipulatorArm) : true;
    const hasSideThrusters = options.hasSideThrusters !== undefined ? Boolean(options.hasSideThrusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasManipulatorArm, hasSideThrusters, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_yellow: { hull: '#E6B32E', trim: '#2E3A48', steel: '#B8C4D0', seabed: '#4B5563', coral: '#D96B52', glow: '#00E5FF' },
        arctic_research: { hull: '#DCE4EC', trim: '#2A435E', steel: '#B0BECB', seabed: '#52606D', coral: '#48A999', glow: '#38BDF8' },
        trench_orange: { hull: '#DF642A', trim: '#2D343E', steel: '#C2CBD4', seabed: '#434A54', coral: '#C49A45', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.55 * S,
        plinthH: 0.24 * S,
        plinthD: (hullLength + 1.35) * S,
        hullL: hullLength * S,
        rHull: 0.94 * S,
        hullY: 1.56 * S,
        rDome: 0.64 * S,
        rPontoon: 0.24 * S,
        pontoonX: 0.98 * S,
        pontoonY: 0.56 * S,
        pontoonL: (hullLength * 0.84) * S,
        cupolaY: 2.52 * S,
        cupolaH: 0.44 * S,
        sonarY: 3.04 * S,
        rDish: 0.34 * S,
        rThruster: 0.22 * S,
        rGauge: 0.11 * S
    });

    const matSeabed = makeMat('mat_pod_seabed', 'stone_mineral', { color: pal.seabed, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', { color: '#242932', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matHull = makeMat('mat_pod_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.34, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_pod_frame', 'metal_hardware', { color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matSteel = makeMat('mat_pod_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_pod_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSonarSpin = makeMat('mat_pod_sonar_spin', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRotorSpin = makeMat('mat_pod_rotor_spin', 'metal_hardware', { color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matInterior = makeMat('mat_pod_interior', 'secondary_trim', { color: '#1A2430', roughness: 0.68, metalness: 0.08 });
    const matCoral = makeMat('mat_pod_coral', 'primary_surface', { color: pal.coral, roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmGlow = makeMat('mat_pod_warm_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.trim);
        if (matByName.mat_pod_steel) matByName.mat_pod_steel.color.set(p.steel);
        if (matByName.mat_pod_seabed) matByName.mat_pod_seabed.color.set(p.seabed);
        if (matByName.mat_pod_coral) matByName.mat_pod_coral.color.set(p.coral);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.28);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
        if (matByName.mat_pod_warm_glow) {
            setDayEmissive(matByName.mat_pod_warm_glow, '#FF9E2C', 0.24);
            setNightEmissive(matByName.mat_pod_warm_glow, '#FF9E2C', 1.40);
        }
    });

    // 1. Seabed Plinth & Grounded Diorama Accents
    const plinth = markNamedPart(makeMesh('pod_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matSeabed));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 11 });
    const coralGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, seed: 23 });
    const plinthMaxX = L.plinthW * 0.5 - 0.36 * S;
    const plinthMaxZ = L.plinthD * 0.5 - 0.36 * S;
    for (const [ri, rx, rz, ry] of [
        [1, -plinthMaxX * 0.88, plinthMaxZ * 0.82, 0.4],
        [2, plinthMaxX * 0.86, -plinthMaxZ * 0.78, -0.6]
    ]) {
        const rock = makeMesh(`pod_seabed_rock_${ri}`, rockGeo, matSeabed);
        rock.position.set(rx, L.plinthH + 0.08 * S, rz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    const coral = makeMesh('pod_seabed_coral', coralGeo, matCoral);
    coral.position.set(-plinthMaxX * 0.84, L.plinthH + 0.16 * S, -plinthMaxZ * 0.72);
    animGroup.add(coral);
    rockGeo.dispose();
    coralGeo.dispose();

    // 2. Landing Skids, Outrigger Legs & Ballast Pontoons
    const legSpanX = Math.min(1.24 * S, L.plinthW * 0.5 - 0.34 * S);
    const legSpanZ = Math.min(L.hullL * 0.34, L.plinthD * 0.5 - 0.34 * S);
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.10 * S, 0.42 * S, 0.025 * S, 2, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`pod_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * legSpanX, L.plinthH + 0.04 * S, sz * legSpanZ);
            animGroup.add(pad);

            makeStrutBetween(
                `pod_landing_leg_${tag}`,
                [sx * legSpanX, L.plinthH + 0.08 * S, sz * legSpanZ],
                [sx * (L.rHull * 0.72), L.hullY - L.rHull * 0.58, sz * (L.hullL * 0.28)],
                [0.068 * S, 0.058 * S],
                matFrame,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 10 }
            );

            const brk = makeMesh(`pod_leg_bracket_${tag}`, bracketGeo, matSteel);
            brk.position.set(sx * (L.rHull * 0.72), L.hullY - L.rHull * 0.58, sz * (L.hullL * 0.28));
            animGroup.add(brk);
        }
    }
    padGeo.dispose();
    bracketGeo.dispose();

    const pHalf = L.pontoonL * 0.5;
    const pontoonGeo = makeLatheProfile([
        [0, -pHalf],
        [L.rPontoon * 0.58, -pHalf + 0.06 * S],
        [L.rPontoon, -pHalf + 0.22 * S],
        [L.rPontoon, pHalf - 0.22 * S],
        [L.rPontoon * 0.58, pHalf - 0.06 * S],
        [0, pHalf]
    ], 14);
    pontoonGeo.rotateX(Math.PI * 0.5);
    const clampRingGeo = new THREE.TorusGeometry(L.rPontoon + 0.014 * S, 0.022 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const pontoon = markNamedPart(makeMesh(`pod_ballast_pontoon_${sideTag}`, pontoonGeo, matFrame));
        pontoon.position.set(sx * L.pontoonX, L.pontoonY, 0);
        animGroup.add(pontoon);

        for (const sz of [-1, 1]) {
            const band = makeMesh(`pod_pontoon_band_${sideTag}_${sz > 0 ? 'f' : 'b'}`, clampRingGeo, matSteel);
            band.position.set(sx * L.pontoonX, L.pontoonY, sz * (L.pontoonL * 0.28));
            animGroup.add(band);

            makeStrutBetween(
                `pod_pontoon_strut_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.pontoonX, L.pontoonY + L.rPontoon * 0.7, sz * (L.pontoonL * 0.28)],
                [sx * (L.rHull * 0.76), L.hullY - L.rHull * 0.36, sz * (L.pontoonL * 0.28)],
                0.045 * S,
                matSteel,
                { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
            );
        }
    }
    pontoonGeo.dispose();
    clampRingGeo.dispose();

    // 3. Primary Pressure Hull & Structural Rib Rings
    const hHalf = L.hullL * 0.5;
    const hullGeo = makeLatheProfile([
        [0, -hHalf],
        [L.rHull * 0.66, -hHalf + 0.08 * S],
        [L.rHull * 0.94, -hHalf + 0.30 * S],
        [L.rHull, -hHalf + 0.52 * S],
        [L.rHull, hHalf - 0.52 * S],
        [L.rHull * 0.94, hHalf - 0.30 * S],
        [L.rHull * 0.68, hHalf - 0.08 * S],
        [0, hHalf]
    ], 24);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('pod_pressure_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.hullY, 0);
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const ribGeo = new THREE.TorusGeometry(L.rHull + 0.028 * S, 0.042 * S, 8, 24);
    for (const [ri, rz] of [[1, -L.hullL * 0.24], [2, 0], [3, L.hullL * 0.24]]) {
        const rib = makeMesh(`pod_hull_rib_${ri}`, ribGeo, matFrame);
        rib.position.set(0, L.hullY, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Front (+Z) Panoramic Observation Dome & Interior Console
    const frontZ = hHalf - 0.06 * S;
    const bezelGeo = new THREE.TorusGeometry(L.rDome + 0.04 * S, 0.068 * S, 10, 24);
    const frontBezel = markNamedPart(makeMesh('pod_front_viewport_bezel', bezelGeo, matFrame));
    frontBezel.position.set(0, L.hullY, frontZ);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.05 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`pod_viewport_bolt_${b + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rDome + 0.04 * S), L.hullY + Math.sin(ang) * (L.rDome + 0.04 * S), frontZ + 0.055 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const interiorBack = makeMesh('pod_interior_bulkhead', new THREE.CylinderGeometry(L.rDome * 0.96, L.rDome * 0.96, 0.08 * S, 20), matInterior);
    interiorBack.rotation.x = Math.PI * 0.5;
    interiorBack.position.set(0, L.hullY, frontZ - 0.02 * S);
    animGroup.add(interiorBack);

    const consoleBox = makeMesh('pod_interior_console', makeRoundedBox(0.68 * S, 0.26 * S, 0.28 * S, 0.03 * S, 2, 2.5), matFrame);
    consoleBox.position.set(0, L.hullY - 0.26 * S, frontZ + 0.14 * S);
    const consoleScreen = makeMesh('pod_interior_telemetry', makeRoundedBox(0.46 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    consoleScreen.position.set(0, L.hullY - 0.14 * S, frontZ + 0.24 * S);
    consoleScreen.rotation.x = -0.35;
    const cabinLight = makeMesh('pod_interior_lamp', new THREE.SphereGeometry(0.09 * S, 10, 8), matWarmGlow, false);
    cabinLight.position.set(0, L.hullY + 0.34 * S, frontZ + 0.10 * S);
    animGroup.add(consoleBox, consoleScreen, cabinLight);

    const domeGeo = new THREE.SphereGeometry(L.rDome, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52);
    domeGeo.rotateX(Math.PI * 0.5);
    const domeMesh = markNamedPart(makeMesh('pod_observation_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.hullY, frontZ - 0.02 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // 5. Rear (-Z) Pressurized Airlock Hatch & Umbilical Collar
    const rearZ = -hHalf + 0.04 * S;
    const hatchCollar = markNamedPart(makeMesh('pod_rear_airlock_collar', makeRecessedPanel(0.96 * S, 0.96 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.025 * S, { upAxis: '-z' }), matFrame));
    hatchCollar.position.set(0, L.hullY, rearZ - 0.06 * S);
    animGroup.add(hatchCollar);

    const wheelRimGeo = new THREE.TorusGeometry(0.18 * S, 0.024 * S, 8, 16);
    const hatchWheel = markNamedPart(makeMesh('pod_airlock_handwheel', wheelRimGeo, matBrass));
    hatchWheel.position.set(0, L.hullY, rearZ - 0.17 * S);
    animGroup.add(hatchWheel);
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.34 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('pod_airlock_spoke_1', spokeGeo, matSteel);
    sp1.position.set(0, L.hullY, rearZ - 0.17 * S);
    const sp2 = makeMesh('pod_airlock_spoke_2', spokeGeo, matSteel);
    sp2.position.set(0, L.hullY, rearZ - 0.17 * S);
    sp2.rotation.z = Math.PI * 0.5;
    animGroup.add(sp1, sp2);
    spokeGeo.dispose();

    const umbGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.05 * S], [0.10 * S, 0.05 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]], 12);
    umbGeo.rotateX(-Math.PI * 0.5);
    const umbPort = makeMesh('pod_umbilical_port', umbGeo, matSteel);
    umbPort.position.set(0.36 * S, L.hullY - 0.52 * S, rearZ - 0.04 * S);
    animGroup.add(umbPort);
    umbGeo.dispose();

    // 6. Side Portholes & Forward Floodlight Pods
    const portRingGeo = new THREE.TorusGeometry(0.24 * S, 0.036 * S, 8, 18);
    portRingGeo.rotateY(Math.PI * 0.5);
    const portGlassGeo = new THREE.CylinderGeometry(0.22 * S, 0.22 * S, 0.05 * S, 16);
    portGlassGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const pRing = makeMesh(`pod_porthole_ring_${sTag}`, portRingGeo, matBrass);
        pRing.position.set(sx * (L.rHull - 0.01 * S), L.hullY + 0.06 * S, L.hullL * 0.12);
        const pGlow = makeMesh(`pod_porthole_glass_${sTag}`, portGlassGeo, matWarmGlow, false);
        pGlow.position.set(sx * (L.rHull - 0.02 * S), L.hullY + 0.06 * S, L.hullL * 0.12);
        animGroup.add(pRing, pGlow);
    }
    portRingGeo.dispose();
    portGlassGeo.dispose();

    const lampBodyGeo = makeLatheProfile([[0, -0.10 * S], [0.075 * S, -0.10 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    lampBodyGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = new THREE.SphereGeometry(0.092 * S, 12, 8);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const lx = sx * 0.62 * S;
        const ly = L.hullY + 0.68 * S;
        const lz = frontZ - 0.18 * S;
        makeStrutBetween(`pod_lamp_bracket_${sTag}`, [sx * 0.44 * S, L.hullY + 0.52 * S, lz - 0.06 * S], [lx, ly, lz], 0.03 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
        const lamp = makeMesh(`pod_floodlight_${sTag}`, lampBodyGeo, matFrame);
        lamp.position.set(lx, ly, lz);
        const lens = makeMesh(`pod_floodlight_lens_${sTag}`, lampLensGeo, matGlow, false);
        lens.position.set(lx, ly, lz + 0.08 * S);
        animGroup.add(lamp, lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    // 7. Dorsal Conning Cupola, Roll-Cage Handrails & Rotating Sonar Array (rotor_pivot)
    const cupolaGeo = makeLatheProfile([
        [0, 0],
        [0.48 * S, 0],
        [0.44 * S, L.cupolaH * 0.72],
        [0.34 * S, L.cupolaH],
        [0, L.cupolaH]
    ], 18);
    const cupola = markNamedPart(makeMesh('pod_dorsal_cupola', cupolaGeo, matHull));
    cupola.position.set(0, L.cupolaY - 0.08 * S, -0.06 * S);
    animGroup.add(cupola);
    cupolaGeo.dispose();

    const cupolaBand = makeMesh('pod_cupola_trim', new THREE.TorusGeometry(0.47 * S, 0.028 * S, 8, 20), matFrame);
    cupolaBand.rotation.x = Math.PI * 0.5;
    cupolaBand.position.set(0, L.cupolaY + 0.02 * S, -0.06 * S);
    animGroup.add(cupolaBand);

    for (const sx of [-1, 1]) {
        const railPts = [
            [sx * 0.56 * S, L.hullY + L.rHull * 0.82, -0.58 * S],
            [sx * 0.58 * S, L.hullY + L.rHull * 1.06, -0.44 * S],
            [sx * 0.58 * S, L.hullY + L.rHull * 1.06, 0.32 * S],
            [sx * 0.56 * S, L.hullY + L.rHull * 0.82, 0.46 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.028 * S, 14, 8);
        animGroup.add(makeMesh(`pod_roof_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel));
        railGeo.dispose();
    }

    const sonarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sonarY, -0.06 * S], {
        role: 'sonar_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mastGeo = makeLatheProfile([[0, -0.18 * S], [0.10 * S, -0.18 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]], 12);
    sonarPivot.add(makeMesh('pod_sonar_mast', mastGeo, matSonarSpin));
    mastGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rDish * 0.42, -0.04 * S],
        [L.rDish * 0.84, 0.05 * S],
        [L.rDish, 0.12 * S],
        [L.rDish * 0.92, 0.13 * S],
        [L.rDish * 0.40, 0.02 * S],
        [0, 0.01 * S]
    ], 16);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('pod_sonar_dish', dishGeo, matSonarSpin));
    dishMesh.position.set(0, 0.14 * S, 0.06 * S);
    sonarPivot.add(dishMesh);
    dishGeo.dispose();

    const emitterBall = makeMesh('pod_sonar_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    emitterBall.position.set(0, 0.14 * S, 0.19 * S);
    sonarPivot.add(emitterBall);

    const hydroBar = makeMesh('pod_hydrophone_bar', makeRoundedBox(0.54 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matFrame);
    hydroBar.position.set(0, 0.02 * S, 0);
    sonarPivot.add(hydroBar);

    // 8. Hero Asymmetry: Starboard (-X) Oxygen Rack, Pressure Gauge Decal & Equipment Bay ID Plaque
    const tankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.10 * S, -0.30 * S], [0.11 * S, -0.22 * S],
        [0.11 * S, 0.22 * S], [0.09 * S, 0.30 * S], [0.04 * S, 0.36 * S], [0, 0.36 * S]
    ], 12);
    for (const [ti, tz] of [[1, -0.44 * S], [2, -0.18 * S]]) {
        const tank = makeMesh(`pod_oxygen_tank_${ti}`, tankGeo, matSteel);
        tank.position.set(-(L.rHull + 0.09 * S), L.hullY + 0.10 * S, tz);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const tankRack = makeMesh('pod_tank_rack', makeRoundedBox(0.16 * S, 0.12 * S, 0.56 * S, 0.02 * S, 1, 2.5), matFrame);
    tankRack.position.set(-(L.rHull + 0.04 * S), L.hullY + 0.10 * S, -0.31 * S);
    animGroup.add(tankRack);

    const gaugeHousingGeo = makeLatheProfile([[0, -0.05 * S], [L.rGauge, -0.05 * S], [L.rGauge, 0.05 * S], [0, 0.05 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('pod_pressure_gauge_housing', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(-(L.rHull + 0.10 * S), L.hullY + 0.34 * S, -0.10 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E0622A';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pod_pressure_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side Equipment Bay & Identification Stencil Plaque (Unobstructed +X Face)
    const equipBay = markNamedPart(makeMesh('pod_port_equipment_bay', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.84 * S, 0.03 * S, 2, 2.5)), matFrame));
    equipBay.position.set(L.rHull - 0.02 * S, L.hullY - 0.16 * S, -0.34 * S);
    animGroup.add(equipBay);

    const matIdDecal = makeCanvasDecal('mat_pod_id_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hull;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POD-07', w * 0.5, h * 0.44, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ABYSSAL LAB', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('pod_id_plaque', equipBay, matIdDecal, [0.68 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric Aft Starboard Telemetry Whip Antenna (Strictly Outside Sonar Sweep)
    const antX = -0.68 * S;
    const antZ = -L.hullL * 0.36;
    const antBase = makeMesh('pod_antenna_base', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matFrame);
    antBase.position.set(antX, L.hullY + L.rHull * 0.78, antZ);
    const antMast = makeMesh('pod_antenna_mast', new THREE.CylinderGeometry(0.014 * S, 0.024 * S, 0.78 * S, 8), matSteel);
    antMast.position.set(antX, L.hullY + L.rHull * 0.78 + 0.42 * S, antZ);
    const antTip = makeMesh('pod_antenna_tip', new THREE.SphereGeometry(0.036 * S, 8, 6), matGlow, false);
    antTip.position.set(antX, L.hullY + L.rHull * 0.78 + 0.82 * S, antZ);
    animGroup.add(antBase, antMast, antTip);

    // 9. Optional Structure Knob 1: Port Articulated Sample Manipulator Arm & Sample Basket
    if (hasManipulatorArm) {
        const armShoulder = markNamedPart(mountPivotAtLocal('arm_shoulder_pivot', animGroup, [0.76 * S, L.hullY - 0.38 * S, frontZ - 0.24 * S], {
            role: 'manipulator_shoulder', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-40, 35], y: [-45, 45] }
        }));
        const shoulderOffset = makeOffsetGroup(armShoulder, 'arm_shoulder_offset', { rot: [0.22, -0.18, 0] });
        shoulderOffset.add(makeMesh('pod_arm_shoulder_hub', new THREE.SphereGeometry(0.10 * S, 10, 8), matBrass));

        const upperLen = 0.52 * S;
        const upperBoom = makeMesh('pod_arm_upper_boom', makeRoundedBox(0.09 * S, 0.09 * S, upperLen, 0.02 * S, 1, 2.5), matSteel);
        upperBoom.position.set(0, 0, upperLen * 0.5);
        shoulderOffset.add(upperBoom);

        const armElbow = markNamedPart(mountPivotAtLocal('arm_elbow_pivot', shoulderOffset, [0, 0, upperLen], {
            role: 'manipulator_elbow', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-75, 25] }
        }));
        const elbowOffset = makeOffsetGroup(armElbow, 'arm_elbow_offset', { rot: [-0.36, 0, 0] });
        elbowOffset.add(makeMesh('pod_arm_elbow_joint', new THREE.SphereGeometry(0.08 * S, 10, 8), matBrass));

        const foreLen = 0.44 * S;
        const foreBoom = makeMesh('pod_arm_forearm', makeRoundedBox(0.075 * S, 0.075 * S, foreLen, 0.018 * S, 1, 2.5), matFrame);
        foreBoom.position.set(0, 0, foreLen * 0.5);
        elbowOffset.add(foreBoom);

        const clawGeo = makeRoundedBox(0.03 * S, 0.055 * S, 0.18 * S, 0.008 * S, 1, 2.5);
        for (const cs of [-1, 1]) {
            const prong = makeMesh(`pod_arm_claw_${cs > 0 ? 'l' : 'r'}`, clawGeo, matBrass);
            prong.position.set(cs * 0.055 * S, 0, foreLen + 0.08 * S);
            prong.rotation.y = -cs * 0.24;
            elbowOffset.add(prong);
        }
        clawGeo.dispose();

        const basket = markNamedPart(makeMesh('pod_sample_basket', makeRecessedPanel(0.46 * S, 0.24 * S, 0.44 * S, 0.04 * S, 0.16 * S, 0.016 * S, { upAxis: '+y' }), matFrame));
        basket.position.set(L.pontoonX, L.pontoonY + L.rPontoon + 0.11 * S, L.pontoonL * 0.34);
        animGroup.add(basket);
    }

    // 10. Optional Structure Knob 2: Twin Side Ducted Stabilizer Thrusters
    if (hasSideThrusters) {
        const shroudGeo = makeLatheProfile([
            [L.rThruster * 0.88, -0.18 * S],
            [L.rThruster + 0.045 * S, -0.16 * S],
            [L.rThruster + 0.055 * S, 0],
            [L.rThruster + 0.045 * S, 0.16 * S],
            [L.rThruster * 0.88, 0.18 * S],
            [L.rThruster * 0.86, 0.14 * S],
            [L.rThruster * 0.90, 0],
            [L.rThruster * 0.86, -0.14 * S],
            [L.rThruster * 0.88, -0.18 * S]
        ], 16);
        shroudGeo.rotateX(Math.PI * 0.5);
        const bladeGeo = makeRoundedBox(0.032 * S, L.rThruster * 1.56, 0.018 * S, 0.006 * S, 1, 2.5);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const tx = sx * (L.rHull + 0.42 * S);
            const ty = L.hullY + 0.26 * S;
            const tz = -0.16 * S;

            makeStrutBetween(
                `pod_thruster_pylon_${sTag}`,
                [sx * (L.rHull - 0.04 * S), ty - 0.04 * S, tz],
                [tx - sx * (L.rThruster * 0.9), ty, tz],
                0.055 * S,
                matFrame,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );

            const shroud = markNamedPart(makeMesh(`pod_thruster_shroud_${sTag}`, shroudGeo, matHull));
            shroud.position.set(tx, ty, tz);
            animGroup.add(shroud);

            const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${sTag}_pivot`, animGroup, [tx, ty, tz], {
                role: 'thruster_propeller', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 120, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
            }));
            const hub = makeMesh(`pod_thruster_hub_${sTag}`, new THREE.SphereGeometry(0.058 * S, 10, 8), matRotorSpin);
            tPivot.add(hub);
            for (let k = 0; k < 3; k++) {
                const blade = makeMesh(`pod_thruster_blade_${sTag}_${k + 1}`, bladeGeo, matRotorSpin);
                blade.rotation.z = (k / 3) * Math.PI;
                blade.rotation.x = 0.32;
                tPivot.add(blade);
            }
            addSocket(`thruster_fx_${sTag}`, tPivot, [0, 0, -0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
        shroudGeo.dispose();
        bladeGeo.dispose();
    }

    // 11. Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.sonarY + 0.28 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.36 * S, L.hullY - 0.52 * S, rearZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    const hullColliderGroup = makeGroup('col_pod_hull_ref');
    hullColliderGroup.position.set(0, L.hullY, 0);
    addAutoCollider(plinth, { name: 'col_pod_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hullMesh, { name: 'col_pod_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(sonarPivot, { name: 'col_pod_sonar', type: 'box', parentNode: sonarPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
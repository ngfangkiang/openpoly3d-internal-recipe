// Asset: rocket_docking_port | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Precision aerospace IDSS-style docking collar with rotary capture ring, guide petals, pressure hatch & umbilical rack.

export const meta = {
    id: 'rocket_docking_port',
    name: 'Rocket Docking Port',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rocket', 'docking', 'space', 'airlock', 'machinery', 'aerospace', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'gold_foil_eva'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasUmbilicalRack: { type: 'boolean', group: 'structure', default: true },
        hasHatchWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White IDSS',
            values: { colorway: 'orbital_white', accentColor: '', petalCount: 4, hasUmbilicalRack: true, hasHatchWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Petal Collar',
            values: { colorway: 'titanium_slate', accentColor: '', petalCount: 3, hasUmbilicalRack: false, hasHatchWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Petal Station Port',
            values: { colorway: 'gold_foil_eva', accentColor: '', petalCount: 6, hasUmbilicalRack: true, hasHatchWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Orbital Eclipse Approach',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', petalCount: 4, hasUmbilicalRack: true, hasHatchWheel: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean 5-Petal Bulkhead',
            values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', petalCount: 5, hasUmbilicalRack: false, hasHatchWheel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'lunar_cargo_rover', 'eva_airlock_console', 'propellant_cryo_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'gold_foil_eva'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 3, 6, 4);
    const hasUmbilicalRack = options.hasUmbilicalRack !== undefined ? Boolean(options.hasUmbilicalRack) : true;
    const hasHatchWheel = options.hasHatchWheel !== undefined ? Boolean(options.hasHatchWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasUmbilicalRack, hasHatchWheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', frame: '#3A424E', ring: '#B8C4D0', hardware: '#D4A24C', base: '#252A33', glow: '#00E5FF' },
        titanium_slate: { hull: '#586372', frame: '#2E343E', ring: '#CFD8E3', hardware: '#E07A38', base: '#20242C', glow: '#FF9E2C' },
        gold_foil_eva: { hull: '#D4A24C', frame: '#363C47', ring: '#DCE4EC', hardware: '#9FAAB8', base: '#232830', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        hasUmbilicalRack,
        hasHatchWheel,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.06 * S,
        axleY: 0.86 * S,
        hullZ: -0.08 * S,
        rHull: 0.56 * S,
        rRearFlange: 0.64 * S,
        rFrontCollar: 0.60 * S,
        rHatchBay: 0.42 * S,
        rHatchDoor: 0.39 * S,
        rViewport: 0.13 * S,
        rRingOuter: 0.56 * S,
        rRingInner: 0.44 * S,
        rWheel: 0.17 * S,
        rGauge: 0.11 * S,
        zBack: -0.46 * S,
        zFrontFace: 0.24 * S,
        zHatchBack: 0.10 * S,
        ringZ: 0.34 * S,
        wheelZ: 0.24 * S,
        portX: 0.72 * S
    });

    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRing = makeMat('mat_dock_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_dock_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_dock_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGasket = makeMat('mat_dock_gasket', 'stone_mineral', {
        color: '#1E222A', roughness: 0.86, metalness: 0.03, aoAxis: 'radial_z', microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_ring) matByName.mat_dock_ring.color.set(p.ring);
        if (matByName.mat_dock_hardware) matByName.mat_dock_hardware.color.set(p.hardware);
        if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.30);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.55);
        }
    });

    // 1. Deck Foundation Plinth & Structural Cradle
    const baseSlab = markNamedPart(makeMesh('dock_deck_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, L.hullZ);
    animGroup.add(baseSlab);

    const cradleSaddle = markNamedPart(makeMesh('dock_cradle_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.32 * S, 0.68 * S, 0.03 * S, 2, 2.5, 0.88)), matFrame));
    cradleSaddle.position.set(0, L.baseH + 0.14 * S, L.hullZ);
    animGroup.add(cradleSaddle);

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.56 * S, 0.025 * S, 2, 2.5, 0.82));
    for (const sgn of [-1, 1]) {
        const stanchion = makeMesh(`dock_cradle_stanchion_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matFrame);
        stanchion.position.set(sgn * 0.44 * S, L.baseH + 0.26 * S, L.hullZ);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const baseBoltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dock_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseBoltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.015 * S, L.hullZ + sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    baseBoltGeo.dispose();

    // 2. Main Cylindrical Pressure Tunnel & Recessed Front Hatch Bay
    const hullProfile = [
        [0, L.zBack],
        [L.rRearFlange, L.zBack],
        [L.rRearFlange, L.zBack + 0.08 * S],
        [L.rHull, L.zBack + 0.09 * S],
        [L.rHull, L.zFrontFace - 0.10 * S],
        [L.rFrontCollar, L.zFrontFace - 0.09 * S],
        [L.rFrontCollar, L.zFrontFace],
        [L.rHatchBay, L.zFrontFace],
        [L.rHatchBay, L.zHatchBack],
        [0, L.zHatchBack]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, 28));
    hullGeo.rotateX(Math.PI * 0.5);
    const mainHull = markNamedPart(makeMesh('dock_pressure_hull', hullGeo, matHull));
    mainHull.position.set(0, L.axleY, 0);
    animGroup.add(mainHull);
    hullGeo.dispose();

    // Structural reinforcement band around mid-barrel
    const bandGeo = makeLatheProfile([
        [L.rHull - 0.01 * S, -0.06 * S],
        [L.rHull + 0.025 * S, -0.05 * S],
        [L.rHull + 0.025 * S, 0.05 * S],
        [L.rHull - 0.01 * S, 0.06 * S]
    ], 24);
    bandGeo.rotateX(Math.PI * 0.5);
    const hullBand = makeMesh('dock_hull_collar_band', bandGeo, matFrame);
    hullBand.position.set(0, L.axleY, L.hullZ);
    animGroup.add(hullBand);
    bandGeo.dispose();

    // 3. Recessed Pressure Hatch & Armored Viewport
    const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHatchDoor, 0],
        [L.rHatchDoor, 0.04 * S],
        [L.rHatchDoor - 0.04 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 20));
    hatchGeo.rotateX(Math.PI * 0.5);
    const hatchDoor = markNamedPart(makeMesh('dock_pressure_hatch', hatchGeo, matFrame));
    hatchDoor.position.set(0, L.axleY, L.zHatchBack + 0.012 * S);
    animGroup.add(hatchDoor);
    hatchGeo.dispose();

    const hatchRibGeo = makeRoundedBox(L.rHatchDoor * 1.65, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const ang of [Math.PI * 0.25, -Math.PI * 0.25]) {
        const rib = makeMesh(`dock_hatch_rib_${ang > 0 ? 'a' : 'b'}`, hatchRibGeo, matHull);
        rib.position.set(0, L.axleY, L.zHatchBack + 0.072 * S);
        rib.rotation.z = ang;
        animGroup.add(rib);
    }
    hatchRibGeo.dispose();

    // Viewport bezel, interior glow backing, and armored glass lens
    const vpBezelGeo = new THREE.TorusGeometry(L.rViewport, 0.018 * S, 8, 20);
    const vpBezel = makeMesh('dock_viewport_bezel', vpBezelGeo, matHardware);
    vpBezel.position.set(0, L.axleY, L.zHatchBack + 0.082 * S);
    animGroup.add(vpBezel);
    vpBezelGeo.dispose();

    const vpBackGeo = makeLatheProfile([[0, 0], [L.rViewport * 0.92, 0], [L.rViewport * 0.92, 0.014 * S], [0, 0.014 * S]], 16);
    vpBackGeo.rotateX(Math.PI * 0.5);
    const vpBack = makeMesh('dock_viewport_cabin_glow', vpBackGeo, matGlow, false);
    vpBack.position.set(0, L.axleY, L.zHatchBack + 0.068 * S);
    animGroup.add(vpBack);
    vpBackGeo.dispose();

    const vpGlassGeo = makeLatheProfile([[0, 0], [L.rViewport * 0.94, 0], [L.rViewport * 0.94, 0.012 * S], [0, 0.012 * S]], 16);
    vpGlassGeo.rotateX(Math.PI * 0.5);
    const vpGlass = makeMesh('dock_viewport_glass', vpGlassGeo, matGlass, false);
    vpGlass.position.set(0, L.axleY, L.zHatchBack + 0.088 * S);
    animGroup.add(vpGlass);
    vpGlassGeo.dispose();

    // 4. Optional Manual Hatch Locking Handwheel (rotor_pivot)
    if (hasHatchWheel) {
        const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 20);
        wheelPivot.add(markNamedPart(makeMesh('dock_hatch_wheel_rim', rimGeo, matHardware)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const sp = makeMesh(`dock_hatch_wheel_spoke_${i + 1}`, spokeGeo, matRing);
            sp.rotation.z = (i * Math.PI) / 3;
            wheelPivot.add(sp);
        }
        spokeGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.042 * S, -0.055 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 12);
        hubGeo.rotateX(Math.PI * 0.5);
        wheelPivot.add(makeMesh('dock_hatch_wheel_hub', hubGeo, matRing));
        hubGeo.dispose();
    }

    // 5. Rotating Soft-Capture Ring & Guide Petals (ring_outer_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.ringZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringProfile = [
        [L.rRingInner, -0.045 * S],
        [L.rRingOuter, -0.045 * S],
        [L.rRingOuter, 0.030 * S],
        [L.rRingOuter - 0.02 * S, 0.055 * S],
        [L.rRingInner + 0.02 * S, 0.055 * S],
        [L.rRingInner, 0.030 * S],
        [L.rRingInner, -0.045 * S]
    ];
    const captureRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 28));
    captureRingGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(markNamedPart(makeMesh('dock_capture_ring', captureRingGeo, matRing)));
    captureRingGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry((L.rRingInner + L.rRingOuter) * 0.5, 0.018 * S, 8, 28);
    const gasket = makeMesh('dock_pressure_gasket', gasketGeo, matGasket);
    gasket.position.set(0, 0, 0.056 * S);
    ringPivot.add(gasket);
    gasketGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.012 * S, 2, 2.5, 0.65));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.06 * S, 0.09 * S, 0.012 * S, 1, 2.5));
    const ringBoltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.6);

    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2 + Math.PI / L.petalCount;
        const rPetal = L.rRingInner + 0.045 * S;
        const px = Math.cos(ang) * rPetal;
        const py = Math.sin(ang) * rPetal;

        const petal = makeMesh(`dock_guide_petal_${i + 1}`, petalGeo, matRing);
        petal.position.set(px, py, 0.105 * S);
        petal.rotation.z = ang - Math.PI * 0.5;
        petal.rotateX(-0.34);
        ringPivot.add(petal);

        const rLatch = L.rRingOuter - 0.015 * S;
        const latch = makeMesh(`dock_capture_latch_${i + 1}`, latchGeo, matHardware);
        latch.position.set(Math.cos(ang) * rLatch, Math.sin(ang) * rLatch, 0.01 * S);
        latch.rotation.z = ang;
        ringPivot.add(latch);
    }

    const ringBoltCount = 8;
    for (let b = 0; b < ringBoltCount; b++) {
        const ang = (b / ringBoltCount) * Math.PI * 2;
        const rBolt = (L.rRingInner + L.rRingOuter) * 0.5;
        const rBoltMesh = makeMesh(`dock_ring_bolt_${b + 1}`, ringBoltGeo, matHardware);
        rBoltMesh.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, 0.048 * S);
        rBoltMesh.rotation.z = ang;
        ringPivot.add(rBoltMesh);
    }
    petalGeo.dispose();
    latchGeo.dispose();
    ringBoltGeo.dispose();

    // 6. Six Stationary Shock-Absorber Damper Struts Behind Capture Ring
    for (let i = 0; i < 6; i++) {
        const angA = (i / 6) * Math.PI * 2 + 0.12;
        const angB = angA + (i % 2 === 0 ? 0.34 : -0.34);
        const rRear = L.rFrontCollar - 0.04 * S;
        const rFront = L.rRingOuter - 0.06 * S;
        const pA = [Math.cos(angA) * rRear, L.axleY + Math.sin(angA) * rRear, L.zFrontFace - 0.04 * S];
        const pB = [Math.cos(angB) * rFront, L.axleY + Math.sin(angB) * rFront, L.ringZ - 0.035 * S];
        makeStrutBetween(`dock_damper_strut_${i + 1}`, pA, pB, [0.022 * S, 0.018 * S], matHardware, {
            embed: 0.02 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 7. Upper Alignment Status Panel + Reticle Decal (Unobstructed Front Face)
    const statusBox = markNamedPart(makeMesh('dock_status_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matFrame));
    statusBox.position.set(0, L.axleY + L.rHull + 0.05 * S, L.zFrontFace - 0.12 * S);
    animGroup.add(statusBox);

    const matStatusDecal = makeCanvasDecal('mat_dock_reticle', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.24, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24 - 22, h * 0.5);
        ctx2d.lineTo(w * 0.24 + 22, h * 0.5);
        ctx2d.moveTo(w * 0.24, h * 0.5 - 22);
        ctx2d.lineTo(w * 0.24, h * 0.5 + 22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IDSS-01', w * 0.44, h * 0.5, w * 0.48);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dock_status_stencil', statusBox, matStatusDecal, [0.30 * S, 0.105 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Four Perimeter Alignment LED Pods
    const ledPodGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const ledLensGeo = new THREE.SphereGeometry(0.022 * S, 8, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rLed = L.rFrontCollar + 0.01 * S;
        const lx = Math.cos(ang) * rLed;
        const ly = L.axleY + Math.sin(ang) * rLed;
        const pod = makeMesh(`dock_led_pod_${i + 1}`, ledPodGeo, matFrame);
        pod.position.set(lx, ly, L.zFrontFace - 0.04 * S);
        pod.rotation.z = ang;
        const lens = makeMesh(`dock_led_lens_${i + 1}`, ledLensGeo, matGlow, false);
        lens.position.set(lx, ly, L.zFrontFace - 0.016 * S);
        animGroup.add(pod, lens);
    }
    ledPodGeo.dispose();
    ledLensGeo.dispose();

    // 8. Twin Standard Flanged Pipe Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0],
        [0.15 * S, 0],
        [0.15 * S, 0.04 * S],
        [0.115 * S, 0.04 * S],
        [0.115 * S, 0.18 * S],
        [0.08 * S, 0.18 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dock_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rHull - 0.02 * S), L.axleY, L.hullZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 9. Rear Bulkhead Avionics Bay, Cooling Fins & Circular Pressure Gauge
    const rearBay = markNamedPart(makeMesh('dock_rear_avionics_bay', makeRecessedPanel(0.62 * S, 0.44 * S, 0.12 * S, 0.06 * S, 0.05 * S, 0.015 * S, { upAxis: '-z' }), matFrame));
    rearBay.position.set(0, L.axleY + 0.08 * S, L.zBack - 0.05 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.07 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dock_rear_cooling_fin_${f + 1}`, finGeo, matHull);
        fin.position.set(0, L.axleY - 0.24 * S - f * 0.065 * S, L.zBack - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gaugeHostGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.055 * S], [L.rGauge, 0.068 * S], [0, 0.068 * S]], 18);
    gaugeHostGeo.rotateX(-Math.PI * 0.5);
    const gaugeHost = makeMesh('dock_pressure_gauge_host', gaugeHostGeo, matHardware);
    gaugeHost.position.set(-0.18 * S, L.axleY + 0.10 * S, L.zBack - 0.095 * S);
    animGroup.add(gaugeHost);
    gaugeHostGeo.dispose();

    const matGauge = makeCanvasDecal('mat_dock_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('101 kPa', w * 0.5, h * 0.74, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dock_pressure_gauge_dial', gaugeHost, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 10. Top Strobe Beacon (Always Present, Outside Ring Sweep)
    const beaconBase = makeMesh('dock_beacon_base', makeLatheProfile([[0.07 * S, 0], [0.07 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 12), matFrame);
    beaconBase.position.set(-0.28 * S, L.axleY + L.rHull - 0.03 * S, L.hullZ - 0.14 * S);
    const beaconDome = makeMesh('dock_beacon_dome', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false);
    beaconDome.position.set(-0.28 * S, L.axleY + L.rHull + 0.045 * S, L.hullZ - 0.14 * S);
    animGroup.add(beaconBase, beaconDome);

    // 11. Asymmetric Umbilical Rack & COAS Optical Mast (Structure Knob, Outside Ring Sweep)
    if (hasUmbilicalRack) {
        const rackHousing = markNamedPart(makeMesh('dock_umbilical_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.44 * S, 0.30 * S, 0.025 * S, 2, 2.5)), matFrame));
        rackHousing.position.set(L.rHull + 0.12 * S, L.axleY + 0.18 * S, L.hullZ - 0.16 * S);
        animGroup.add(rackHousing);

        const hoseA = makeMesh('dock_umbilical_hose_a', makeTaperedTube([
            [L.rHull - 0.04 * S, L.axleY + 0.36 * S, L.hullZ - 0.12 * S],
            [L.rHull + 0.08 * S, L.axleY + 0.46 * S, L.hullZ - 0.14 * S],
            [L.rHull + 0.12 * S, L.axleY + 0.38 * S, L.hullZ - 0.16 * S]
        ], 0.024 * S, 12, 8), matGasket);
        const hoseB = makeMesh('dock_umbilical_hose_b', makeTaperedTube([
            [L.rHull - 0.04 * S, L.axleY + 0.24 * S, L.hullZ - 0.22 * S],
            [L.rHull + 0.10 * S, L.axleY + 0.28 * S, L.hullZ - 0.26 * S],
            [L.rHull + 0.12 * S, L.axleY + 0.20 * S, L.hullZ - 0.20 * S]
        ], 0.020 * S, 12, 8), matHardware);
        animGroup.add(hoseA, hoseB);

        const mastPole = makeMesh('dock_coas_mast', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.26 * S], [0, 0.26 * S]], 10), matRing);
        mastPole.position.set(L.rHull + 0.12 * S, L.axleY + 0.38 * S, L.hullZ - 0.16 * S);
        const mastHead = makeMesh('dock_coas_sensor', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.09 * S, 0.12 * S, 0.015 * S, 1, 2.5)), matHull);
        mastHead.position.set(L.rHull + 0.12 * S, L.axleY + 0.65 * S, L.hullZ - 0.15 * S);
        const mastLens = makeMesh('dock_coas_lens', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        mastLens.position.set(L.rHull + 0.12 * S, L.axleY + 0.65 * S, L.hullZ - 0.088 * S);
        animGroup.add(mastPole, mastHead, mastLens);
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.hullZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.hullZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_docking_port_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringPivot, { name: 'col_docking_capture_ring', type: 'box', parentNode: ringPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
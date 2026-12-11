// Asset: spiky_rollermine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Armored spherical rolling mine with radial kinetic spikes, dual cogged drive bands,
// counter-rotating internal gyro ring, glowing plasma core, asymmetric optical scanner, and optional roll cage.

export const meta = {
    id: 'spiky_rollermine',
    name: 'Spiky Rollermine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'rolling_hazard', 'energy_core', 'customizable_colorway'],
    sceneTags: ['rollermine', 'mine', 'spiky', 'drone', 'sci-fi', 'machinery', 'hazard', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        port_a: 'Right polar axle hub port (-X) for docking clamp or status module',
        port_b: 'Left polar axle hub port (+X) for docking clamp or status module',
        vfx_origin: 'Center energy core origin for electrical arc, shockwave, or armed pulse VFX'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'combine_gunmetal',
            options: ['combine_gunmetal', 'hazard_industrial', 'crimson_hunter']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        spikeLength: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.65,
            max: 1.45,
            step: 0.05
        },
        spikeCount: {
            type: 'number',
            group: 'structure',
            default: 8,
            min: 6,
            max: 10,
            step: 2
        },
        hasRollCage: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.80,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Tactical Gunmetal Rollermine',
            values: { colorway: 'combine_gunmetal', accentColor: '', spikeLength: 1.0, spikeCount: 8, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Mine',
            values: { colorway: 'hazard_industrial', accentColor: '', spikeLength: 0.70, spikeCount: 6, hasRollCage: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Heavy Siege Rollermine',
            values: { colorway: 'crimson_hunter', accentColor: '', spikeLength: 1.40, spikeCount: 10, hasRollCage: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Armed Night Stalker',
            values: { colorway: 'combine_gunmetal', accentColor: '#00E5FF', spikeLength: 1.15, spikeCount: 8, hasRollCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped High-Spike Sweeper',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', spikeLength: 1.25, spikeCount: 10, hasRollCage: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'tactical_turret_drone',
        'plasma_energy_cell',
        'armored_mine_crate',
        'magnetic_docking_pad'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['combine_gunmetal', 'hazard_industrial', 'crimson_hunter'], 'combine_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeLength = clamp(options.spikeLength, 0.65, 1.45, 1.0);
    const spikeCount = clampInt(options.spikeCount, 6, 10, 8);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeLength, spikeCount, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        combine_gunmetal:  { armor: '#465260', frame: '#252A32', spike: '#C2CDD8', brass: '#D4A24C', glow: '#00E5FF', decalBg: '#1D232B' },
        hazard_industrial: { armor: '#D69A2B', frame: '#2A2D34', spike: '#B8C4D0', brass: '#525B68', glow: '#FF9E2C', decalBg: '#23262C' },
        crimson_hunter:    { armor: '#9E323E', frame: '#23252C', spike: '#CED8E2', brass: '#DFAA4E', glow: '#FF3B6B', decalBg: '#241B20' }
    };
    const pal = PALETTES[colorway] || PALETTES.combine_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCore = 0.34 * S;
    const rHull = 0.382 * S;
    const spikeLen = 0.21 * spikeLength * S;
    const rSpikeBase = 0.056 * S;
    const rHub = 0.165 * S;
    const hubOuterX = 0.425 * S;
    const rGear = 0.415 * S;
    const rCage = 0.455 * S;
    const centerY = rHull + spikeLen * 0.88;

    const L = strictLayout({
        S, spikeLength, spikeCount, hasRollCage,
        rCore, rHull, spikeLen, rSpikeBase, rHub, hubOuterX, rGear, rCage, centerY
    });

    const matArmor = makeMat('mat_mine_armor', 'primary_surface', {
        color: pal.armor,
        roughness: clamp(roleProfile?.roughnessLadder?.armorOrPaint, 0.38, 0.48, 0.42),
        metalness: 0.30,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        aoAxis: 'radial_x'
    });
    const matFrame = makeMat('mat_mine_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.86,
        metalness: 0.06,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matSpike = makeMat('mat_mine_spike', 'metal_hardware', {
        color: pal.spike,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.27,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.66,
        depthWrite: false
    });
    const matGlow = makeMat('mat_mine_core_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_mine_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let k = 0; k < 3; k++) {
            const a0 = k * ((Math.PI * 2) / 3) + 0.18;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, a0, a0 + 1.32);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RM-09', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.combine_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mine_armor) matByName.mat_mine_armor.color.set(p.armor);
        if (matByName.mat_mine_frame) matByName.mat_mine_frame.color.set(p.frame);
        if (matByName.mat_mine_spike) matByName.mat_mine_spike.color.set(p.spike);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_mine_core_glow) {
            matByName.mat_mine_core_glow.color.set(g);
            setDayEmissive(matByName.mat_mine_core_glow, g, 0.32);
            setNightEmissive(matByName.mat_mine_core_glow, g, 1.60);
        }
        if (matByName.mat_mine_hatch_decal) {
            setDayEmissive(matByName.mat_mine_hatch_decal, g, 0.20);
            setNightEmissive(matByName.mat_mine_hatch_decal, g, 1.15);
        }
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerSpherePairs = [
        [0, -L.rCore],
        [L.rCore * 0.42, -L.rCore * 0.91],
        [L.rCore * 0.76, -L.rCore * 0.65],
        [L.rCore * 0.95, -L.rCore * 0.31],
        [L.rCore * 1.00, -L.rCore * 0.08],
        [L.rCore * 0.92, 0],
        [L.rCore * 1.00, L.rCore * 0.08],
        [L.rCore * 0.95, L.rCore * 0.31],
        [L.rCore * 0.76, L.rCore * 0.65],
        [L.rCore * 0.42, L.rCore * 0.91],
        [0, L.rCore]
    ];
    const innerHullGeo = makeLatheProfile(innerSpherePairs, 18);
    innerHullGeo.rotateZ(Math.PI * 0.5);
    const innerHull = markNamedPart(makeMesh('mine_inner_pressure_hull', innerHullGeo, matFrame));
    rotorPivot.add(innerHull);
    innerHullGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.94, 0.022 * S, 8, 20);
    coreRingGeo.rotateY(Math.PI * 0.5);
    const coreEquatRing = markNamedPart(makeMesh('mine_core_equator_glow', coreRingGeo, matGlow, false));
    corePivot.add(coreEquatRing);
    coreRingGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
    const coreCrystal = makeMesh('mine_core_crystal', coreCrystalGeo, matGlow, false);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', rotorPivot, [0, 0, 0], {
        role: 'gyro_ring',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRingGeo = new THREE.TorusGeometry(L.rCore * 0.975, 0.018 * S, 8, 20);
    const gyroRing = markNamedPart(makeMesh('mine_internal_gyro_ring', gyroRingGeo, matBrass));
    ringInnerPivot.add(gyroRing);
    gyroRingGeo.dispose();

    const driveCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(16, L.rGear, L.rGear * 0.91, 0.44), 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 })
    );
    for (const sgn of [-1, 1]) {
        const driveRing = markNamedPart(makeMesh(`mine_drive_ring_${sgn > 0 ? 'l' : 'r'}`, driveCogGeo, matFrame));
        driveRing.position.set(sgn * 0.145 * S, 0, 0);
        rotorPivot.add(driveRing);
    }
    driveCogGeo.dispose();

    const armorPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.25 * S, 0.038 * S, 0.042 * S, 0.052 * S, { segX: 5, segY: 4, oval: 0.22 }));
    for (let i = 0; i < 6; i++) {
        const theta = (i / 6) * Math.PI * 2;
        const plate = makeMesh(`mine_armor_plate_${i + 1}`, armorPlateGeo, matArmor);
        plate.position.set(0, Math.sin(theta) * L.rHull, Math.cos(theta) * L.rHull);
        plate.rotation.x = -theta;
        rotorPivot.add(plate);
    }
    armorPlateGeo.dispose();

    const sideArmorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.21 * S, 0.034 * S, 0.035 * S, 0.040 * S, { segX: 4, segY: 4, oval: 0.25 }));
    for (const sx of [-1, 1]) {
        for (let j = 0; j < 4; j++) {
            const theta = (j / 4) * Math.PI * 2 + Math.PI * 0.25;
            const dir = new THREE.Vector3(sx * 0.62, Math.sin(theta) * 0.78, Math.cos(theta) * 0.78).normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
            const sPlate = makeMesh(`mine_flank_plate_${sx > 0 ? 'l' : 'r'}_${j + 1}`, sideArmorGeo, matArmor);
            sPlate.position.copy(dir).multiplyScalar(L.rHull * 0.96);
            sPlate.quaternion.copy(q);
            rotorPivot.add(sPlate);
        }
    }
    sideArmorGeo.dispose();

    const hubPairs = [
        [0, 0],
        [L.rHub * 1.12, 0],
        [L.rHub * 1.12, 0.045 * S],
        [L.rHub * 0.94, 0.085 * S],
        [L.rHub * 0.88, 0.115 * S],
        [0, 0.115 * S]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubPairs, 16));
    const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.92, 0.015 * S, 8, 16);
    hubRingGeo.rotateY(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hub = markNamedPart(makeMesh(`mine_polar_hub_${tag}`, hubGeo, matArmor));
        hub.rotation.z = -sx * Math.PI * 0.5;
        hub.position.set(sx * (L.hubOuterX - 0.115 * S), 0, 0);
        rotorPivot.add(hub);

        const hRing = makeMesh(`mine_polar_bezel_${tag}`, hubRingGeo, matBrass);
        hRing.position.set(sx * (L.hubOuterX - 0.018 * S), 0, 0);
        rotorPivot.add(hRing);

        mountSurfaceDecal(`mine_polar_emblem_${tag}`, hub, matHatchDecal, [L.rHub * 1.48, L.rHub * 1.48], {
            face: sx > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: rotorPivot
        });
    }
    hubGeo.dispose();
    hubRingGeo.dispose();

    const collarPairs = [
        [0, 0],
        [L.rSpikeBase * 1.38, 0],
        [L.rSpikeBase * 1.24, 0.048 * S],
        [L.rSpikeBase * 0.92, 0.068 * S],
        [0, 0.068 * S]
    ];
    const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPairs, 6));

    const spikePairs = [
        [0, 0],
        [L.rSpikeBase * 0.86, 0],
        [L.rSpikeBase * 0.78, L.spikeLen * 0.24],
        [L.rSpikeBase * 0.90, L.spikeLen * 0.30],
        [L.rSpikeBase * 0.52, L.spikeLen * 0.62],
        [L.rSpikeBase * 0.16, L.spikeLen * 0.94],
        [0, L.spikeLen]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikePairs, 8));

    const upVec = new THREE.Vector3(0, 1, 0);
    const mountSpikeAtDir = (namePrefix, dirVec, mountRadius, scaleLen = 1.0) => {
        const dir = dirVec.clone().normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

        const collar = makeMesh(`${namePrefix}_collar`, spikeCollarGeo, matFrame);
        collar.position.copy(dir).multiplyScalar(mountRadius);
        collar.quaternion.copy(q);
        rotorPivot.add(collar);

        const spike = makeMesh(`${namePrefix}_tip`, spikeGeo, matSpike);
        spike.position.copy(dir).multiplyScalar(mountRadius + 0.032 * S);
        spike.quaternion.copy(q);
        if (scaleLen !== 1.0) spike.scale.set(1, scaleLen, 1);
        rotorPivot.add(spike);
    };

    const mountR = L.rCore - 0.015 * S;
    for (let i = 0; i < L.spikeCount; i++) {
        const theta = (i / L.spikeCount) * Math.PI * 2 + Math.PI / L.spikeCount;
        mountSpikeAtDir(`mine_eq_spike_${i + 1}`, new THREE.Vector3(0, Math.sin(theta), Math.cos(theta)), mountR, 1.0);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (let j = 0; j < 4; j++) {
            const theta = (j / 4) * Math.PI * 2;
            const dir = new THREE.Vector3(sx * 0.64, Math.sin(theta) * 0.77, Math.cos(theta) * 0.77);
            mountSpikeAtDir(`mine_lat_spike_${tag}_${j + 1}`, dir, mountR * 0.98, 0.86);
        }
    }
    spikeCollarGeo.dispose();
    spikeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let r = 0; r < 8; r++) {
        const theta = (r / 8) * Math.PI * 2;
        const sx = r % 2 === 0 ? 1 : -1;
        const dir = new THREE.Vector3(sx * 0.34, Math.sin(theta) * 0.94, Math.cos(theta) * 0.94).normalize();
        const rivet = makeMesh(`mine_hull_rivet_${r + 1}`, rivetGeo, matBrass);
        rivet.position.copy(dir).multiplyScalar(L.rHull + 0.008 * S);
        rotorPivot.add(rivet);
    }
    rivetGeo.dispose();

    const scanDir = new THREE.Vector3(0.36, 0.56, 0.74).normalize();
    const scanQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), scanDir);
    const scanPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.115 * S, 0.095 * S, 0.022 * S, 2, 2.4));
    const scanPod = markNamedPart(makeMesh('mine_optical_scanner_pod', scanPodGeo, matFrame));
    scanPod.position.copy(scanDir).multiplyScalar(L.rHull - 0.008 * S);
    scanPod.quaternion.copy(scanQuat);
    rotorPivot.add(scanPod);
    scanPodGeo.dispose();

    const lensBezelGeo = new THREE.TorusGeometry(0.040 * S, 0.010 * S, 8, 14);
    const lensBezel = makeMesh('mine_scanner_bezel', lensBezelGeo, matBrass);
    lensBezel.position.copy(scanDir).multiplyScalar(L.rHull + 0.042 * S);
    lensBezel.quaternion.copy(scanQuat);
    rotorPivot.add(lensBezel);
    lensBezelGeo.dispose();

    const lensEyeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const lensEye = makeMesh('mine_scanner_eye', lensEyeGeo, matGlow, false);
    lensEye.position.copy(scanDir).multiplyScalar(L.rHull + 0.030 * S);
    rotorPivot.add(lensEye);
    lensEyeGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    const lensDome = makeMesh('mine_scanner_glass', lensDomeGeo, matGlass, false);
    lensDome.position.copy(scanDir).multiplyScalar(L.rHull + 0.038 * S);
    rotorPivot.add(lensDome);
    lensDomeGeo.dispose();

    const latchDir = new THREE.Vector3(-0.38, 0.52, -0.76).normalize();
    const latchQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), latchDir);
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.075 * S, 0.018 * S, 2, 2.4));
    const latchPod = markNamedPart(makeMesh('mine_tether_latch_box', latchGeo, matBrass));
    latchPod.position.copy(latchDir).multiplyScalar(L.rHull - 0.006 * S);
    latchPod.quaternion.copy(latchQuat);
    rotorPivot.add(latchPod);
    latchGeo.dispose();

    const stubGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.075 * S], [0.008 * S, 0.115 * S], [0, 0.115 * S]], 8);
    const stub = makeMesh('mine_telemetry_stub', stubGeo, matSpike);
    stub.position.copy(latchDir).multiplyScalar(L.rHull + 0.025 * S);
    stub.quaternion.setFromUnitVectors(upVec, latchDir);
    rotorPivot.add(stub);
    stubGeo.dispose();

    if (L.hasRollCage) {
        const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.022 * S, 8, 28);
        cageRingGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cageArc = markNamedPart(makeMesh(`mine_roll_cage_ring_${tag}`, cageRingGeo, matFrame));
            cageArc.position.set(sx * 0.215 * S, 0, 0);
            rotorPivot.add(cageArc);

            for (let k = 0; k < 2; k++) {
                const ang = k * Math.PI + Math.PI * 0.25;
                const pA = [sx * 0.18 * S, Math.sin(ang) * (L.rCore * 0.88), Math.cos(ang) * (L.rCore * 0.88)];
                const pB = [sx * 0.215 * S, Math.sin(ang) * L.rCage, Math.cos(ang) * L.rCage];
                makeStrutBetween(`mine_cage_strut_${tag}_${k + 1}`, pA, pB, [0.016 * S, 0.014 * S], matBrass, {
                    embed: 0.016 * S,
                    radialSeg: 8,
                    parent: rotorPivot
                });
            }
        }
        cageRingGeo.dispose();
    }

    addSocket('port_a', rotorPivot, [-L.hubOuterX, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'vfx_status'] });
    addSocket('port_b', rotorPivot, [L.hubOuterX, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(rotorPivot, { name: 'col_rollermine_sphere', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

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
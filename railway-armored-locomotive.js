// Asset: railway_armored_locomotive | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Single-root armored rail locomotive with 4 flanged wheel axles, cowcatcher plow, recessed armored cab, and elevated dorsal turret.

export const meta = {
    id: 'railway_armored_locomotive',
    name: 'Railway Armored Locomotive',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim'],
    sceneTags: ['railway', 'locomotive', 'armored_train', 'military', 'heavy_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_olive', options: ['ironclad_olive', 'arctic_grey', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasDorsalTurret: { type: 'boolean', group: 'structure', default: true },
        hasArmorSkirts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Assault',
            values: { colorway: 'ironclad_olive', accentColor: '', hullLength: 6.4, hasDorsalTurret: true, hasArmorSkirts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Switcher',
            values: { colorway: 'arctic_grey', accentColor: '', hullLength: 5.6, hasDorsalTurret: false, hasArmorSkirts: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Siege Dreadnought',
            values: { colorway: 'ironclad_olive', accentColor: '', hullLength: 7.4, hasDorsalTurret: true, hasArmorSkirts: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Raider',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', hullLength: 6.4, hasDorsalTurret: true, hasArmorSkirts: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Command Engine',
            values: { colorway: 'arctic_grey', accentColor: '#00E5FF', hullLength: 6.7, hasDorsalTurret: false, hasArmorSkirts: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'railway_straight_track_6m',
        'armored_rail_artillery_car',
        'heavy_railway_depot_gate',
        'tactical_rail_crew_officer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildElevatedTurret, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_olive', 'arctic_grey', 'obsidian_siege'], 'ironclad_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const hasDorsalTurret = options.hasDorsalTurret !== undefined ? Boolean(options.hasDorsalTurret) : true;
    const hasArmorSkirts = options.hasArmorSkirts !== undefined ? Boolean(options.hasArmorSkirts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasDorsalTurret, hasArmorSkirts, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_olive: { armor: '#4E5B47', secondary: '#363E34', frame: '#2B3036', brass: '#C89B46', stripe: '#D9A438', light: '#FF9E2C' },
        arctic_grey: { armor: '#8A96A3', secondary: '#525C68', frame: '#2B313B', brass: '#BFA266', stripe: '#3A82C4', light: '#00E5FF' },
        obsidian_siege: { armor: '#343A44', secondary: '#23272F', frame: '#1A1D24', brass: '#D4A24C', stripe: '#C93B4B', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const width = 2.46 * S;
    const halfW = width * 0.5;
    const rWheel = 0.44 * S;
    const tireW = 0.16 * S;
    const trackHalfW = 0.78 * S;
    const deckY = 0.98 * S;
    const boilerLen = len * 0.56;
    const cabLen = len * 0.30;
    const cabFrontZ = -halfL + 0.36 * S + cabLen;
    const cabRearZ = -halfL + 0.36 * S;
    const cabCenterZ = (cabFrontZ + cabRearZ) * 0.5;
    const cabTopY = 2.74 * S;
    const boilerRearZ = cabFrontZ - 0.06 * S;
    const boilerFrontZ = boilerRearZ + boilerLen;
    const boilerCenterZ = (boilerRearZ + boilerFrontZ) * 0.5;
    const boilerTopY = 2.18 * S;
    const zAxle1 = halfL - 1.12 * S;
    const zAxle2 = halfL - 2.12 * S;
    const zAxle3 = -halfL + 2.12 * S;
    const zAxle4 = -halfL + 1.12 * S;

    const L = strictLayout({
        S, len, halfL, width, halfW, rWheel, tireW, trackHalfW, deckY,
        boilerLen, boilerRearZ, boilerFrontZ, boilerCenterZ, boilerTopY,
        cabLen, cabFrontZ, cabRearZ, cabCenterZ, cabTopY,
        zAxle1, zAxle2, zAxle3, zAxle4,
        turretZ: boilerCenterZ + 0.12 * S,
        stackZ: boilerFrontZ - 0.62 * S,
        hasDorsalTurret, hasArmorSkirts
    });

    const matArmor = makeMat('mat_loco_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_loco_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.64, metalness: 0.32, hdrMetalness: 0.58,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_loco_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.36, hdrMetalness: 0.66, microKind: 'metal'
    });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheel = makeMat('mat_loco_wheel', 'metal_hardware', {
        color: '#737D88', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matWheelHub = makeMat('mat_loco_wheel_hub', 'secondary_trim', {
        color: '#343A42', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_loco_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#78A8C2', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_loco_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_loco_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabGlow = makeMat('mat_loco_cab_glow', 'emissive_core', {
        color: lightHex, roughness: 0.20, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.15,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalSideMat = makeCanvasDecal('mat_loco_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.14, w - 32, 16);
        ctx.fillRect(16, h * 0.80, w - 32, 12);
        ctx.fillStyle = '#E8EEF2';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRON-07', w * 0.5, h * 0.48, w - 48);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(32, h * 0.34);
        ctx.lineTo(68, h * 0.48);
        ctx.lineTo(32, h * 0.62);
        ctx.moveTo(w - 32, h * 0.34);
        ctx.lineTo(w - 68, h * 0.48);
        ctx.lineTo(w - 32, h * 0.62);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.15 });

    const decalNoseMat = makeCanvasDecal('mat_loco_nose_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.68, w * 0.6);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_armor) matByName.mat_loco_armor.color.set(p.armor);
        if (matByName.mat_loco_secondary) matByName.mat_loco_secondary.color.set(p.secondary);
        if (matByName.mat_loco_frame) matByName.mat_loco_frame.color.set(p.frame);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_headlight) {
            matByName.mat_loco_headlight.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_loco_headlight, lx, 1.65);
        }
        if (matByName.mat_loco_cab_glow) {
            matByName.mat_loco_cab_glow.color.set(lx);
            setDayEmissive(matByName.mat_loco_cab_glow, lx, 0.15);
            setNightEmissive(matByName.mat_loco_cab_glow, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Heavy Steel Underframe & Running Board Deck (clear of wheel lanes)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.42 * S, L.len - 0.12 * S, 0.025 * S, 2, 2.4));
    const spineMesh = markNamedPart(makeMesh('loco_underframe_spine', spineGeo, matFrame));
    spineMesh.position.set(0, L.deckY - 0.28 * S, 0);
    chassisPivot.add(spineMesh);
    spineGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, 0.14 * S, L.len, 0.022 * S, 2, 2.5));
    const deckMesh = markNamedPart(makeMesh('loco_running_deck', deckGeo, matSecondary));
    deckMesh.position.set(0, L.deckY, 0);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Front & Rear Buffer Beams
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.06 * S, 0.34 * S, 0.22 * S, 0.02 * S, 2, 2.4));
    const frontBeam = markNamedPart(makeMesh('front_buffer_beam', beamGeo, matFrame));
    frontBeam.position.set(0, L.deckY - 0.14 * S, L.halfL + 0.05 * S);
    const rearBeam = markNamedPart(makeMesh('rear_buffer_beam', beamGeo, matFrame));
    rearBeam.position.set(0, L.deckY - 0.14 * S, -L.halfL - 0.05 * S);
    chassisPivot.add(frontBeam, rearBeam);
    beamGeo.dispose();

    // Railway Spring Buffers & Couplers (Front & Rear)
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.068 * S, 0.08 * S],
        [0.068 * S, 0.24 * S], [0.15 * S, 0.26 * S], [0.15 * S, 0.30 * S], [0, 0.31 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.32 * S, 0.025 * S, 2, 2.4));
    for (const [endTag, zDir] of [['f', 1], ['r', -1]]) {
        const zBase = zDir * (L.halfL + 0.14 * S);
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`rail_buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            buf.position.set(sgn * 0.84 * S, L.deckY - 0.14 * S, zBase);
            if (zDir < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);
        }
        const coup = makeMesh(`rail_coupler_${endTag}`, couplerGeo, matFrame);
        coup.position.set(0, L.deckY - 0.18 * S, zDir * (L.halfL + 0.24 * S));
        chassisPivot.add(coup);
    }
    bufferGeo.dispose();
    couplerGeo.dispose();

    // 2. Heavy Armored Cowcatcher Plow (+Z)
    const plowShape = [
        [-L.halfW + 0.06 * S, 0], [L.halfW - 0.06 * S, 0],
        [0.42 * S, 0.72 * S], [-0.42 * S, 0.72 * S]
    ];
    const plowBaseGeo = makeBeveledExtrude(plowShape, 0.12 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const plowBase = markNamedPart(makeMesh('cowcatcher_plow_base', plowBaseGeo, matFrame));
    plowBase.position.set(0, 0.22 * S, L.halfL + 0.06 * S);
    chassisPivot.add(plowBase);
    plowBaseGeo.dispose();

    const plowPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.62 * S, 0.10 * S, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`cowcatcher_blade_${tag}`, plowPlateGeo, matSecondary);
        plate.position.set(sgn * 0.54 * S, 0.48 * S, L.halfL + 0.42 * S);
        plate.rotation.set(-0.34, sgn * 0.46, 0);
        chassisPivot.add(plate);
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`cowcatcher_rib_${tag}_${i}`, makeRoundedBox(0.055 * S, 0.56 * S, 0.06 * S, 0.01 * S, 1, 2.4), matSteel);
            rib.position.set(sgn * (0.24 + i * 0.32) * S, 0.46 * S, L.halfL + (0.64 - i * 0.15) * S);
            rib.rotation.set(-0.34, sgn * 0.46, 0);
            chassisPivot.add(rib);
        }
    }
    plowPlateGeo.dispose();

    // 3. 4-Axle Flanged Steel Rail Wheels, Bogie Side Frames & Coupling Rods
    const wheelProfile = [
        [0, -L.tireW * 0.52],
        [L.rWheel + 0.045 * S, -L.tireW * 0.52],
        [L.rWheel + 0.045 * S, -L.tireW * 0.34],
        [L.rWheel, -L.tireW * 0.28],
        [L.rWheel, L.tireW * 0.50],
        [L.rWheel * 0.72, L.tireW * 0.50],
        [L.rWheel * 0.68, L.tireW * 0.34],
        [0, L.tireW * 0.34]
    ];
    const wheelGeo = makeLatheProfile(wheelProfile, 20);
    const hubCapGeo = makeLatheProfile([
        [0, 0], [L.rWheel * 0.30, 0], [L.rWheel * 0.28, 0.09 * S], [0.06 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const spokeGeo = makeRoundedBox(0.055 * S, L.rWheel * 1.38, 0.045 * S, 0.01 * S, 1, 2.4);

    const axles = [
        ['1', L.zAxle1], ['2', L.zAxle2], ['3', L.zAxle3], ['4', L.zAxle4]
    ];
    for (const [aTag, zPos] of axles) {
        makeStrutBetween(`axle_shaft_${aTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.065 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const rimMesh = makeMesh(`wheel_rim_${aTag}${side}`, wheelGeo, matWheel);
            rimMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wPivot.add(rimMesh);

            const hubMesh = makeMesh(`wheel_hub_${aTag}${side}`, hubCapGeo, matWheelHub);
            hubMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            hubMesh.position.x = sgn * (L.tireW * 0.22);
            wPivot.add(hubMesh);

            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${aTag}${side}_${k}`, spokeGeo, matWheelHub);
                sp.position.x = sgn * (L.tireW * 0.24);
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
        }
    }
    wheelGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // Bogie Side Frames, Journal Boxes & Coupling Rods
    const bogieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 1.56 * S, 0.018 * S, 2, 2.4));
    const journalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.22 * S, 0.016 * S, 2, 2.4));
    const bogiePairs = [
        ['f', (L.zAxle1 + L.zAxle2) * 0.5, L.zAxle1, L.zAxle2],
        ['r', (L.zAxle3 + L.zAxle4) * 0.5, L.zAxle3, L.zAxle4]
    ];
    for (const [bTag, zMid, zA, zB] of bogiePairs) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.trackHalfW + L.tireW * 0.88);
            const bf = makeMesh(`bogie_frame_${bTag}_${sideTag}`, bogieGeo, matFrame);
            bf.position.set(bx, L.rWheel + 0.08 * S, zMid);
            chassisPivot.add(bf);
            makeStrutBetween(`bogie_hanger_${bTag}_${sideTag}`, [bx, L.rWheel + 0.16 * S, zMid], [bx, L.deckY - 0.04 * S, zMid], 0.06 * S, matFrame, { parent: chassisPivot });
            makeStrutBetween(`coupling_rod_${bTag}_${sideTag}`, [bx + sgn * 0.06 * S, L.rWheel - 0.08 * S, zA], [bx + sgn * 0.06 * S, L.rWheel - 0.08 * S, zB], 0.036 * S, matSteel, { parent: chassisPivot });
            for (const [jIdx, jz] of [[0, zA], [1, zB]]) {
                const jb = makeMesh(`journal_box_${bTag}_${sideTag}_${jIdx}`, journalGeo, matSecondary);
                jb.position.set(bx + sgn * 0.02 * S, L.rWheel, jz);
                chassisPivot.add(jb);
            }
        }
    }
    bogieGeo.dispose();
    journalGeo.dispose();

    // Optional Sloped Armored Side Skirts
    if (L.hasArmorSkirts) {
        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.54 * S, L.len - 0.52 * S, 0.016 * S, 2, 2.4));
        const hatchGeo = makeRecessedPanel(0.05 * S, 0.28 * S, 0.72 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skirt = markNamedPart(makeMesh(`armor_skirt_${tag}`, skirtGeo, matArmor));
            skirt.position.set(sgn * (L.halfW - 0.045 * S), L.deckY - 0.30 * S, 0);
            skirt.rotation.z = -sgn * 0.10;
            chassisPivot.add(skirt);
            for (const [hIdx, hz] of [[0, (L.zAxle1 + L.zAxle2) * 0.5], [1, (L.zAxle3 + L.zAxle4) * 0.5]]) {
                const hatch = makeMesh(`skirt_hatch_${tag}_${hIdx}`, hatchGeo, matSecondary);
                hatch.position.set(sgn * (L.halfW + 0.012 * S), L.deckY - 0.30 * S, hz);
                if (sgn < 0) hatch.rotation.y = Math.PI;
                chassisPivot.add(hatch);
            }
        }
        skirtGeo.dispose();
        hatchGeo.dispose();
    }

    // 4. Sloped Armored Boiler / Engine Casemate
    const boilerPts = [
        [-0.96 * S, 0], [0.96 * S, 0],
        [0.92 * S, 0.68 * S], [0.64 * S, 1.18 * S],
        [-0.64 * S, 1.18 * S], [-0.92 * S, 0.68 * S]
    ];
    const boilerGeo = makeBeveledExtrude(boilerPts, L.boilerLen, 0.032 * S, { axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2 });
    const boilerMesh = markNamedPart(makeMesh('armored_boiler_hull', boilerGeo, matArmor));
    boilerMesh.position.set(0, L.deckY + 0.04 * S, L.boilerCenterZ);
    chassisPivot.add(boilerMesh);
    boilerGeo.dispose();

    // Boiler Armored Rib Bands
    const ribPts = [
        [-1.00 * S, 0], [1.00 * S, 0],
        [0.96 * S, 0.70 * S], [0.67 * S, 1.22 * S],
        [-0.67 * S, 1.22 * S], [-0.96 * S, 0.70 * S]
    ];
    const ribGeo = makeBeveledExtrude(ribPts, 0.09 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 });
    for (let i = 0; i < 4; i++) {
        const rz = L.boilerRearZ + (0.16 + i * 0.23) * L.boilerLen;
        const rib = makeMesh(`boiler_armor_rib_${i}`, ribGeo, matSecondary);
        rib.position.set(0, L.deckY + 0.03 * S, rz);
        chassisPivot.add(rib);
    }
    ribGeo.dispose();

    // Sloped Armored Front Nose Glacis & Radiator Grille
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.92 * S, 0.42 * S, 0.04 * S, 2, 2.4, 0.84));
    const noseCap = markNamedPart(makeMesh('armored_nose_glacis', noseCapGeo, matArmor));
    noseCap.position.set(0, L.deckY + 0.54 * S, L.boilerFrontZ + 0.14 * S);
    noseCap.rotation.x = 0.14;
    chassisPivot.add(noseCap);
    noseCapGeo.dispose();

    const frontLouver = makeMesh('front_radiator_louver', makeRecessedPanel(0.92 * S, 0.46 * S, 0.10 * S, 0.035 * S, 0.05 * S, 0.01 * S), matFrame);
    frontLouver.position.set(0, L.deckY + 0.42 * S, L.boilerFrontZ + 0.34 * S);
    chassisPivot.add(frontLouver);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`front_louver_slat_${i}`, makeRoundedBox(0.80 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.deckY + (0.28 + i * 0.095) * S, L.boilerFrontZ + 0.35 * S);
        slat.rotation.x = 0.24;
        chassisPivot.add(slat);
    }

    // Side Radiator Louver Bays (thin along X via upAxis)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideLouv = makeMesh(`side_radiator_${tag}`, makeRecessedPanel(0.08 * S, 0.42 * S, 0.96 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideLouv.position.set(sgn * 0.94 * S, L.deckY + 0.38 * S, L.boilerFrontZ - 0.82 * S);
        chassisPivot.add(sideLouv);
    }

    // Armored Exhaust Smokestack, Sand Dome & Brass Air Horns
    const stackGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.12 * S], [0.20 * S, 0.56 * S],
        [0.25 * S, 0.64 * S], [0.25 * S, 0.72 * S], [0.16 * S, 0.72 * S], [0, 0.66 * S]
    ], 14);
    const stackMesh = markNamedPart(makeMesh('armored_smokestack', stackGeo, matFrame));
    stackMesh.position.set(0, L.boilerTopY - 0.02 * S, L.stackZ);
    chassisPivot.add(stackMesh);
    stackGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.14 * S], [0.26 * S, 0.28 * S], [0.14 * S, 0.34 * S], [0, 0.35 * S]
    ], 14);
    const sandDome = makeMesh('armored_sand_dome', domeGeo, matSecondary);
    sandDome.position.set(0, L.boilerTopY - 0.02 * S, L.stackZ - 0.68 * S);
    chassisPivot.add(sandDome);
    domeGeo.dispose();

    const hornGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.14 * S], [0.075 * S, 0.24 * S], [0, 0.22 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`brass_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
        horn.position.set(sgn * 0.34 * S, L.boilerTopY + 0.08 * S, L.stackZ - 0.18 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    // Front Headlamps + Upper Cyclops Searchlight
    const lampCaseGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.14 * S, 0.16 * S], [0.12 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    lampCaseGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.095 * S, 0.035 * S], [0, 0.045 * S]
    ], 12);
    lampLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const housing = makeMesh(`headlamp_housing_${tag}`, lampCaseGeo, matFrame);
        housing.position.set(sgn * 0.86 * S, L.deckY + 0.20 * S, L.halfL - 0.04 * S);
        const lens = makeMesh(`headlamp_lens_${tag}`, lampLensGeo, matHeadlight, false);
        lens.position.set(sgn * 0.86 * S, L.deckY + 0.20 * S, L.halfL + 0.13 * S);
        chassisPivot.add(housing, lens);
    }
    const searchHousing = markNamedPart(makeMesh('cyclops_searchlight_housing', lampCaseGeo, matSecondary));
    searchHousing.scale.set(1.35, 1.35, 1.25);
    searchHousing.position.set(0, L.deckY + 1.02 * S, L.boilerFrontZ + 0.16 * S);
    const searchLens = makeMesh('cyclops_searchlight_lens', lampLensGeo, matHeadlight, false);
    searchLens.scale.set(1.32, 1.32, 1.2);
    searchLens.position.set(0, L.deckY + 1.02 * S, L.boilerFrontZ + 0.37 * S);
    chassisPivot.add(searchHousing, searchLens);
    lampCaseGeo.dispose();
    lampLensGeo.dispose();

    // 5. Armored Command Cab (-Z Rear Superstructure)
    const cabPts = [
        [-1.14 * S, 0], [1.14 * S, 0],
        [1.10 * S, 1.04 * S], [0.92 * S, 1.66 * S],
        [-0.92 * S, 1.66 * S], [-1.10 * S, 1.04 * S]
    ];
    const cabGeo = makeBeveledExtrude(cabPts, L.cabLen, 0.034 * S, { axis: 'z', cornerRadius: 0.045 * S, bevelSegments: 2 });
    const cabHull = markNamedPart(makeMesh('armored_cab_hull', cabGeo, matArmor));
    cabHull.position.set(0, L.deckY + 0.04 * S, L.cabCenterZ);
    chassisPivot.add(cabHull);
    cabGeo.dispose();

    const cabRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.02 * S, 0.14 * S, L.cabLen + 0.18 * S, 0.03 * S, 2, 2.5));
    const cabRoof = markNamedPart(makeMesh('armored_cab_roof', cabRoofGeo, matSecondary));
    cabRoof.position.set(0, L.cabTopY + 0.02 * S, L.cabCenterZ);
    chassisPivot.add(cabRoof);
    cabRoofGeo.dispose();

    // Recessed Front & Side Armored Viewports with Visor Brows & Interior Glow
    const frontSlitFrame = makeMesh('cab_front_viewport_frame', makeRecessedPanel(1.38 * S, 0.32 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.01 * S), matFrame);
    frontSlitFrame.position.set(0, L.cabTopY - 0.36 * S, L.cabFrontZ + 0.02 * S);
    const frontSlitGlass = makeMesh('cab_front_viewport_glass', makeRoundedBox(1.26 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontSlitGlass.position.set(0, L.cabTopY - 0.36 * S, L.cabFrontZ + 0.045 * S);
    const frontSlitGlow = makeMesh('cab_interior_dash_glow', makeRoundedBox(1.14 * S, 0.14 * S, 0.02 * S, 0.006 * S, 1, 2.4), matCabGlow, false);
    frontSlitGlow.position.set(0, L.cabTopY - 0.38 * S, L.cabFrontZ + 0.01 * S);
    const frontBrow = makeMesh('cab_front_visor_brow', makeRoundedBox(1.48 * S, 0.06 * S, 0.22 * S, 0.012 * S, 2, 2.5), matSecondary);
    frontBrow.position.set(0, L.cabTopY - 0.17 * S, L.cabFrontZ + 0.10 * S);
    frontBrow.rotation.x = 0.22;
    chassisPivot.add(frontSlitFrame, frontSlitGlass, frontSlitGlow, frontBrow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWinFrame = makeMesh(`cab_side_viewport_${tag}`, makeRecessedPanel(0.08 * S, 0.34 * S, 0.86 * S, 0.035 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideWinFrame.position.set(sgn * 1.03 * S, L.cabTopY - 0.42 * S, L.cabCenterZ + 0.14 * S);
        const sideWinGlass = makeMesh(`cab_side_glass_${tag}`, makeRoundedBox(0.026 * S, 0.24 * S, 0.74 * S, 0.008 * S, 1, 2.6), matGlass, false);
        sideWinGlass.position.set(sgn * 1.05 * S, L.cabTopY - 0.42 * S, L.cabCenterZ + 0.14 * S);
        const sideBrow = makeMesh(`cab_side_brow_${tag}`, makeRoundedBox(0.18 * S, 0.05 * S, 0.94 * S, 0.01 * S, 1, 2.4), matSecondary);
        sideBrow.position.set(sgn * 1.10 * S, L.cabTopY - 0.22 * S, L.cabCenterZ + 0.14 * S);
        sideBrow.rotation.z = -sgn * 0.26;
        chassisPivot.add(sideWinFrame, sideWinGlass, sideBrow);
    }

    // Rear Cab Bulkhead, Recessed Access Door, Stowage Crate & Red Tail Lamps (Back-3/4 Polish)
    const rearDoorAlcove = makeMesh('cab_rear_door_alcove', makeRecessedPanel(0.76 * S, 1.32 * S, 0.12 * S, 0.05 * S, 0.07 * S, 0.012 * S, { upAxis: '-z' }), matFrame);
    rearDoorAlcove.position.set(0, L.deckY + 0.78 * S, L.cabRearZ - 0.02 * S);
    const rearDoorLeaf = markNamedPart(makeMesh('cab_rear_armor_door', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 1.18 * S, 0.06 * S, 0.014 * S, 2, 2.4)), matSecondary));
    rearDoorLeaf.position.set(0, L.deckY + 0.78 * S, L.cabRearZ - 0.04 * S);
    const rearWheelLock = makeMesh('rear_door_wheel_lock', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0, 0.03 * S]], 10), matBrass);
    rearWheelLock.rotation.x = -Math.PI * 0.5;
    rearWheelLock.position.set(0.16 * S, L.deckY + 0.78 * S, L.cabRearZ - 0.075 * S);
    const rearCrate = makeMesh('rear_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.28 * S, 0.02 * S, 2, 2.4)), matSecondary);
    rearCrate.position.set(-0.68 * S, L.deckY + 0.26 * S, L.cabRearZ - 0.14 * S);
    chassisPivot.add(rearDoorAlcove, rearDoorLeaf, rearWheelLock, rearCrate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlCase = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.18 * S, 0.18 * S, 0.10 * S, 0.02 * S, 1, 2.4), matFrame);
        tlCase.position.set(sgn * 0.88 * S, L.deckY + 0.24 * S, -L.halfL - 0.04 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.12 * S, 0.03 * S, 0.01 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.88 * S, L.deckY + 0.24 * S, -L.halfL - 0.095 * S);
        chassisPivot.add(tlCase, tlLens);
    }

    // Cab Roof Hatch & Ventilator Cowls (Top-Down Detail)
    const cabHatch = makeMesh('cab_roof_hatch', makeLatheProfile([[0, 0], [0.36 * S, 0], [0.34 * S, 0.09 * S], [0.28 * S, 0.12 * S], [0, 0.12 * S]], 12), matArmor);
    cabHatch.position.set(0.38 * S, L.cabTopY + 0.08 * S, L.cabCenterZ + 0.12 * S);
    const cabVent = makeMesh('cab_roof_ventilator', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.68 * S, 0.02 * S, 2, 2.4)), matFrame);
    cabVent.position.set(-0.42 * S, L.cabTopY + 0.14 * S, L.cabCenterZ - 0.12 * S);
    chassisPivot.add(cabHatch, cabVent);

    // 6. Dorsal Armored Turret OR Command Observation Cupola + Radar Mast (Structure Knob)
    let turretRes = null;
    if (L.hasDorsalTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.boilerTopY - 0.04 * S,
            turretZ: L.turretZ,
            frontDeckY: L.boilerTopY + 0.18 * S,
            barrelOffsetZ: 0.14 * S,
            trunnionHeight: 0.26 * S,
            cradleHalfW: 0.34 * S,
            recoilStroke: 0.26 * S
        }, { frame: matFrame, trim: matSecondary, armor: matArmor });

        const turretPts = [
            [-0.58 * S, 0], [0.58 * S, 0],
            [0.64 * S, 0.28 * S], [0.46 * S, 0.56 * S],
            [-0.46 * S, 0.56 * S], [-0.64 * S, 0.28 * S]
        ];
        const turretShellGeo = makeBeveledExtrude(turretPts, 1.18 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 });
        const turretShell = markNamedPart(makeMesh('dorsal_turret_housing', turretShellGeo, matArmor));
        turretShell.position.set(0, 0.02 * S, -0.08 * S);
        turretRes.turretYaw.add(turretShell);
        turretShellGeo.dispose();

        const bustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.38 * S, 0.44 * S, 0.025 * S, 2, 2.4)), matSecondary);
        bustle.position.set(0, 0.30 * S, -0.78 * S);
        const cupolaHat = makeMesh('turret_commander_hatch', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.10 * S], [0, 0.11 * S]], 12), matSecondary);
        cupolaHat.position.set(0.18 * S, 0.57 * S, -0.18 * S);
        turretRes.turretYaw.add(bustle, cupolaHat);

        const mantletW = Math.min(0.56 * S, turretRes.cradleInnerHalfW * 1.82);
        const mantlet = markNamedPart(makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.30 * S, 0.38 * S, 0.03 * S, 2, 2.4)), matSecondary));
        mantlet.position.set(0, 0, 0.28 * S);
        turretRes.barrelPitch.add(mantlet);

        const barrelLen = 1.92 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.52 * S], [0.088 * S, 0.58 * S],
            [0.082 * S, 1.48 * S], [0.125 * S, 1.54 * S], [0.125 * S, 1.86 * S],
            [0.062 * S, 1.92 * S], [0, 1.92 * S]
        ], 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('heavy_cannon_barrel', barrelGeo, matSteel));
        barrelMesh.position.set(0, 0, 0.22 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0, 0.22 * S + barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        const cupolaBase = markNamedPart(makeMesh('observation_cupola_base', makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.54 * S, 0.34 * S], [0.44 * S, 0.46 * S], [0, 0.48 * S]
        ], 14), matArmor));
        cupolaBase.position.set(0, L.boilerTopY - 0.02 * S, L.turretZ);
        chassisPivot.add(cupolaBase);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_mast_pivot', chassisPivot, [0, L.boilerTopY + 0.44 * S, L.turretZ], {
            role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const mastStem = makeMesh('radar_mast_stem', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.36 * S], [0, 0.36 * S]], 10), matFrame);
        const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matSteel);
        radarBar.position.set(0, 0.34 * S, 0);
        radarPivot.add(mastStem, radarBar);

        addSocket('pintle_mount', chassisPivot, [0, L.boilerTopY + 0.48 * S, L.turretZ - 0.42 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    // 7. Side Walkways, Handrails & Hero Asymmetry (Left Ladder + Right Whip Antenna & Brass Bell)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.halfW - 0.10 * S);
        makeStrutBetween(`side_handrail_top_${tag}`, [rx, L.deckY + 0.62 * S, L.boilerRearZ + 0.12 * S], [rx, L.deckY + 0.62 * S, L.boilerFrontZ - 0.08 * S], 0.022 * S, matSteel, { parent: chassisPivot });
        for (let p = 0; p < 4; p++) {
            const pz = L.boilerRearZ + 0.16 * S + p * ((L.boilerLen - 0.30 * S) / 3);
            makeStrutBetween(`handrail_post_${tag}_${p}`, [rx, L.deckY + 0.02 * S, pz], [rx, L.deckY + 0.62 * S, pz], 0.020 * S, matFrame, { parent: chassisPivot });
        }
    }

    // Asymmetric Left Access Ladder (+X)
    const ladderX = L.halfW + 0.03 * S;
    const ladderZ1 = L.cabFrontZ - 0.24 * S;
    const ladderZ2 = L.cabFrontZ - 0.62 * S;
    makeStrutBetween('side_ladder_rail_f', [ladderX, L.deckY - 0.42 * S, ladderZ1], [ladderX, L.deckY + 0.88 * S, ladderZ1], 0.022 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('side_ladder_rail_r', [ladderX, L.deckY - 0.42 * S, ladderZ2], [ladderX, L.deckY + 0.88 * S, ladderZ2], 0.022 * S, matSteel, { parent: chassisPivot });
    for (let r = 0; r < 5; r++) {
        const ry = L.deckY - 0.30 * S + r * 0.26 * S;
        makeStrutBetween(`side_ladder_rung_${r}`, [ladderX, ry, ladderZ1], [ladderX, ry, ladderZ2], 0.016 * S, matSteel, { parent: chassisPivot });
    }

    // Asymmetric Right Radio Whip Antenna & Brass Signal Bell (-X)
    const antBase = makeMesh('radio_antenna_mount', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.4), matFrame);
    antBase.position.set(-0.78 * S, L.cabTopY + 0.12 * S, L.cabRearZ + 0.22 * S);
    chassisPivot.add(antBase);
    makeStrutBetween('radio_whip_antenna', [-0.78 * S, L.cabTopY + 0.14 * S, L.cabRearZ + 0.22 * S], [-0.84 * S, L.cabTopY + 1.28 * S, L.cabRearZ + 0.12 * S], [0.024 * S, 0.008 * S], matSteel, { parent: chassisPivot });

    const bellGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.08 * S], [0.065 * S, 0.17 * S], [0, 0.19 * S]], 12);
    const signalBell = makeMesh('brass_signal_bell', bellGeo, matBrass);
    signalBell.position.set(-0.62 * S, L.boilerTopY - 0.01 * S, L.boilerFrontZ - 0.24 * S);
    chassisPivot.add(signalBell);
    bellGeo.dispose();

    // 8. 512px Livery Decals on Unobstructed Outer Cab & Nose Faces
    mountSurfaceDecal('cab_side_stencil_l', cabHull, decalSideMat, [0.96 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.24 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('cab_side_stencil_r', cabHull, decalSideMat, [0.96 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.24 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('nose_glacis_emblem', noseCap, decalNoseMat, [0.52 * S, 0.52 * S], { face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.16 * S], conformToSurface: 'auto' });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.56 * S, L.cabCenterZ + 0.22 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_exhaust', chassisPivot, [0, L.boilerTopY + 0.72 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_loco_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + 0.22 * S, 0.12 * S],
        halfExtents: [L.halfW, 1.12 * S, L.halfL + 0.34 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_loco_cab', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + 0.92 * S, L.cabCenterZ],
        halfExtents: [1.14 * S, 0.88 * S, L.cabLen * 0.52],
        layer: 'vehicle'
    });
    if (turretRes) {
        addCollider({
            name: 'col_loco_turret', type: 'box', parentNode: turretRes.turretYaw,
            center: [0, 0.30 * S, -0.10 * S],
            halfExtents: [0.66 * S, 0.34 * S, 0.82 * S],
            layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.zAxle1 - L.zAxle4).toFixed(4))
        }
    });
}
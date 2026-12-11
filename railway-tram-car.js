// Asset: railway_tram_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Heritage-modern bi-directional railway tram car with twin articulated bogies, 8 flanged steel wheels,
// hollow passenger cabin with sliding pocket doors, clerestory roof, and optional diamond pantograph.

export const meta = {
    id: 'railway_tram_car',
    name: 'Heritage Railway Tram Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'tram', 'railway', 'transit', 'streetcar', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'emerald_civic', 'amber_lisbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Crimson Tram',
            values: { colorway: 'heritage_crimson', accentColor: '', carLength: 6.0, hasPantograph: true, doorOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cable Car',
            values: { colorway: 'amber_lisbon', accentColor: '', carLength: 5.2, hasPantograph: false, doorOpen: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Civic Boarding',
            values: { colorway: 'emerald_civic', accentColor: '', carLength: 6.8, hasPantograph: true, doorOpen: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Express Line',
            values: { colorway: 'heritage_crimson', accentColor: '#FF9E2C', carLength: 6.4, hasPantograph: true, doorOpen: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Battery Streetcar Open',
            values: { colorway: 'amber_lisbon', accentColor: '#00E5FF', carLength: 5.6, hasPantograph: false, doorOpen: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['railway_straight_track', 'tram_station_shelter', 'heritage_signal_post', 'vinyl_tram_conductor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'emerald_civic', 'amber_lisbon'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.2, 6.8, 6.0);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, doorOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: {
            body: '#B8323F', upper: '#F5ECDC', roof: '#464E59', trim: '#2A3038',
            brass: '#D4A24C', wood: '#9C6B3F', light: '#FFE6A8', route: '07 · CENTRAL HARBOUR', code: 'TRAM 07'
        },
        emerald_civic: {
            body: '#2C7A5B', upper: '#F2F5EC', roof: '#3E4752', trim: '#232931',
            brass: '#D0A654', wood: '#8C5E35', light: '#FFF0C2', route: '12 · BOTANIC LOOP', code: 'TRAM 12'
        },
        amber_lisbon: {
            body: '#D99B26', upper: '#FFF7E6', roof: '#4A4E56', trim: '#282C34',
            brass: '#C9963B', wood: '#966134', light: '#FFE299', route: '28 · OLD QUARTER', code: 'TRAM 28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.16 * S,
        halfW: 1.08 * S,
        rWheel: 0.34 * S,
        wheelW: 0.13 * S,
        trackHalfW: 0.72 * S,
        bogieZ: carLength * 0.275 * S,
        bogieAxleHalf: 0.48 * S,
        floorY: 0.68 * S,
        beltlineY: 1.42 * S,
        eaveY: 2.28 * S,
        roofY: 2.48 * S,
        clerestoryTopY: 2.74 * S,
        wallT: 0.085 * S,
        doorW: 0.78 * S,
        doorSlideMax: 0.62 * S,
        endCapD: 0.34 * S,
        rHeadlight: 0.145 * S,
        rBuffer: 0.095 * S,
        rBell: 0.085 * S
    });

    const matBody = makeMat('mat_tram_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matUpper = makeMat('mat_tram_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matRoof = makeMat('mat_tram_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.74, metalness: 0.10, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_tram_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.24, hdrMetalness: 0.68
    });
    const matSteel = makeMat('mat_tram_steel', 'metal_hardware', {
        color: '#9AA5B2', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRailWheel = makeMat('mat_tram_wheel', 'metal_hardware', {
        color: '#6C7582', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tram_wheel_hub', 'secondary_trim', {
        color: '#343B44', roughness: 0.56, metalness: 0.32, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_tram_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_tram_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matRubber = makeMat('mat_tram_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tram_glass', 'glass_clear', {
        color: '#9BD6F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tram_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tram_taillight', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLamp = makeMat('mat_tram_cabin_lamp', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.20, metalness: 0.02,
        emissive: '#FFCC70', emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: '#FFCC70', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFCC70', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalDestMat = makeCanvasDecal('decal_tram_destination', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFE8A3';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, w * 0.5, h * 0.52, w - 36);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.22,
        emissive: '#FFD678', emissiveIntensity: nightMode ? 1.1 : 0.22,
        dayEmissive: '#FFD678', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFD678', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    const decalCrestMat = makeCanvasDecal('decal_tram_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.78)';
        ctx.fillRect(20, 24, w - 40, h - 48);
        ctx.fillStyle = pal.upper;
        ctx.font = 'bold 58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.44, w - 60);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MUNICIPAL RAILWAYS', w * 0.5, h * 0.76, w - 60);
    }, { width: 512, height: 192, transparent: true, roughness: 0.34, metalness: 0.18 });

    const decalDashMat = makeCanvasDecal('decal_tram_gauges', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        for (const cx of [w * 0.28, w * 0.72]) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, h * 0.36, 0, Math.PI * 2);
            ctx.fillStyle = '#F7F1E1';
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.strokeStyle = pal.brass;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.5);
            ctx.lineTo(cx + h * 0.22, h * 0.34);
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#C93B4B';
            ctx.stroke();
        }
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('AIR BRAKE · KM/H', w * 0.5, h * 0.90, w - 32);
    }, { width: 512, height: 256, transparent: false, roughness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tram_body) matByName.mat_tram_body.color.set(p.body);
        if (matByName.mat_tram_upper) matByName.mat_tram_upper.color.set(p.upper);
        if (matByName.mat_tram_roof) matByName.mat_tram_roof.color.set(p.roof);
        if (matByName.mat_tram_brass) matByName.mat_tram_brass.color.set(p.brass);
        if (matByName.mat_tram_headlight) {
            matByName.mat_tram_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tram_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_tram_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // 1. UNDERFRAME CHASSIS, STEP WELLS, COWCATCHER (+Z) & REAR COUPLER (-Z)
    const underframeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, L.length - 0.14 * S, 0.025 * S, 2, 2.4));
    const underframe = markNamedPart(makeMesh('tram_underframe', underframeGeo, matIron));
    underframe.position.set(0, L.floorY - 0.08 * S, 0);
    underframeGeo.dispose();
    chassisPivot.add(underframe);

    const floorGeo = makeRoundedBox(L.width - L.wallT * 2.1, 0.06 * S, L.length - 0.44 * S, 0.012 * S, 1, 2.4);
    const cabinFloor = makeMesh('cabin_wood_floor', floorGeo, matWood);
    cabinFloor.position.set(0, L.floorY + 0.025 * S, 0);
    floorGeo.dispose();
    chassisPivot.add(cabinFloor);

    // Side boarding steps under middle doors
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, L.doorW * 1.06, 0.01 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`boarding_step_${tag}`, stepGeo, matIron);
        step.position.set(sgn * (L.halfW - 0.02 * S), L.floorY - 0.24 * S, 0);
        chassisPivot.add(step);
        makeStrutBetween(`step_hanger_f_${tag}`, [sgn * (L.halfW - 0.12 * S), L.floorY - 0.08 * S, L.doorW * 0.46], [sgn * (L.halfW - 0.04 * S), L.floorY - 0.24 * S, L.doorW * 0.46], 0.018 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`step_hanger_r_${tag}`, [sgn * (L.halfW - 0.12 * S), L.floorY - 0.08 * S, -L.doorW * 0.46], [sgn * (L.halfW - 0.04 * S), L.floorY - 0.24 * S, -L.doorW * 0.46], 0.018 * S, matIron, { parent: chassisPivot });
    }
    stepGeo.dispose();

    // Front bumper & cast-iron cowcatcher fender (+Z)
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.16 * S, 0.03 * S, 2, 2.3));
    const frontBumper = markNamedPart(makeMesh('front_bumper', bumperGeo, matIron));
    frontBumper.position.set(0, L.floorY - 0.06 * S, L.halfL - 0.02 * S);
    const rearBumper = markNamedPart(makeMesh('rear_bumper', bumperGeo, matIron));
    rearBumper.position.set(0, L.floorY - 0.06 * S, -L.halfL + 0.02 * S);
    bumperGeo.dispose();
    chassisPivot.add(frontBumper, rearBumper);

    const cowBeam = makeMesh('cowcatcher_lower_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4)), matIron);
    cowBeam.position.set(0, 0.22 * S, L.halfL + 0.16 * S);
    chassisPivot.add(cowBeam);
    for (let i = -3; i <= 3; i++) {
        const bx = i * 0.22 * S;
        makeStrutBetween(`cowcatcher_bar_${i + 3}`, [bx, L.floorY - 0.10 * S, L.halfL - 0.02 * S], [bx * 0.96, 0.22 * S, L.halfL + 0.16 * S], 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.018 * S });
    }

    // Rear railway buffers & central link coupler (-Z)
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [L.rBuffer, 0.15 * S], [L.rBuffer, 0.19 * S], [0, 0.20 * S]
    ], lodSeg(12, 8));
    bufferGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const buf = makeMesh(`rear_buffer_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
        buf.position.set(sgn * 0.64 * S, L.floorY - 0.06 * S, -L.halfL - 0.04 * S);
        chassisPivot.add(buf);
    }
    bufferGeo.dispose();
    const coupler = makeMesh('rear_coupler_head', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matIron);
    coupler.position.set(0, L.floorY - 0.10 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(coupler);

    // 2. TWIN ARTICULATED BOGIES & 8 FLANGED STEEL RAIL WHEELS
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel + 0.042 * S, -L.wheelW * 0.5],
        [L.rWheel + 0.042 * S, -L.wheelW * 0.26],
        [L.rWheel, -L.wheelW * 0.22],
        [L.rWheel * 0.985, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], lodSeg(16, 10));
    wheelGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.42, -L.wheelW * 0.58],
        [L.rWheel * 0.42, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], lodSeg(10, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.04 * S], [0.056 * S, 0.06 * S],
        [0.072 * S, 0.09 * S], [0.056 * S, 0.11 * S], [0.072 * S, 0.14 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(10, 8));

    const bogieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, L.bogieAxleHalf * 2.55, 0.022 * S, 2, 2.4));
    const axleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.20 * S, 0.024 * S, 1, 2.4));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.18, 0.14 * S, 0.26 * S, 0.022 * S, 2, 2.4));

    for (const [bTag, bZ] of [['f', L.bogieZ], ['r', -L.bogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bZ], {
            role: 'bogie_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        const bolster = makeMesh(`bogie_bolster_${bTag}`, bolsterGeo, matIron);
        bolster.position.set(0, 0.16 * S, 0);
        bogiePivot.add(bolster);
        makeStrutBetween(`bogie_kingpin_${bTag}`, [0, 0.16 * S, 0], [0, L.floorY - L.rWheel - 0.04 * S, 0], 0.09 * S, matIron, { parent: bogiePivot });

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(`bogie_frame_${bTag}${sTag}`, bogieBeamGeo, matIron);
            sideBeam.position.set(sgn * (L.trackHalfW + 0.15 * S), 0.05 * S, 0);
            bogiePivot.add(sideBeam);

            const coil = makeMesh(`bogie_spring_${bTag}${sTag}`, springGeo, matBrass);
            coil.position.set(sgn * (L.trackHalfW + 0.15 * S), 0.08 * S, 0);
            bogiePivot.add(coil);
        }

        for (const [aIdx, aOffZ] of [['1', L.bogieAxleHalf], ['2', -L.bogieAxleHalf]]) {
            makeStrutBetween(`axle_${bTag}${aIdx}`, [-L.trackHalfW - 0.14 * S, 0, aOffZ], [L.trackHalfW + 0.14 * S, 0, aOffZ], 0.042 * S, matSteel, { parent: bogiePivot });
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const box = makeMesh(`axlebox_${bTag}${aIdx}${sTag}`, axleBoxGeo, matIron);
                box.position.set(sgn * (L.trackHalfW + 0.17 * S), 0.0, aOffZ);
                bogiePivot.add(box);

                const wName = aIdx === '1' ? `wheel_${bTag}${sTag}_pivot` : `wheel_${bTag}2${sTag}_pivot`;
                const wPivot = mountPivotAtLocal(wName, bogiePivot, [sgn * L.trackHalfW, 0, aOffZ], {
                    role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bTag}${aIdx}${sTag}`, wheelGeo, matRailWheel);
                if (sgn < 0) wMesh.rotation.y = Math.PI;
                const hMesh = makeMesh(`rail_hub_${bTag}${aIdx}${sTag}`, hubGeo, matWheelHub);
                wPivot.add(wMesh, hMesh);
            }
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    springGeo.dispose();
    bogieBeamGeo.dispose();
    axleBoxGeo.dispose();
    bolsterGeo.dispose();

    // 3. LOWER BODY SIDE APRONS, END CAPS & BRASS BELT MOLDING
    const lowerH = L.beltlineY - L.floorY;
    const lowerMidY = L.floorY + lowerH * 0.5;
    const sideSegLen = (L.length - L.endCapD * 2 - L.doorW) * 0.5;
    const sideSegZ = (L.doorW + sideSegLen) * 0.5;

    const sideLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerH, sideSegLen, 0.018 * S, 2, 2.4));
    const sideBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.028 * S, 0.065 * S, sideSegLen + 0.02 * S, 0.012 * S, 1, 2.4));
    const sideSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.022 * S, 0.075 * S, sideSegLen + 0.02 * S, 0.012 * S, 1, 2.4));

    let sideHostL = null;
    let sideHostR = null;
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const [endTag, zSign] of [['f', 1], ['r', -1]]) {
            const panel = makeMesh(`side_apron_${endTag}${sTag}`, sideLowerGeo, matBody);
            panel.position.set(sgn * (L.halfW - L.wallT * 0.5), lowerMidY, zSign * sideSegZ);
            chassisPivot.add(panel);
            if (endTag === 'f' && sgn > 0) sideHostL = panel;
            if (endTag === 'f' && sgn < 0) sideHostR = panel;

            const belt = makeMesh(`belt_rail_${endTag}${sTag}`, sideBeltGeo, matBrass);
            belt.position.set(sgn * (L.halfW - L.wallT * 0.45), L.beltlineY - 0.015 * S, zSign * sideSegZ);
            const skirt = makeMesh(`skirt_trim_${endTag}${sTag}`, sideSkirtGeo, matUpper);
            skirt.position.set(sgn * (L.halfW - L.wallT * 0.46), L.floorY + 0.05 * S, zSign * sideSegZ);
            chassisPivot.add(belt, skirt);
        }
    }
    sideLowerGeo.dispose();
    sideBeltGeo.dispose();
    sideSkirtGeo.dispose();

    // Front (+Z) & Rear (-Z) End Aprons
    const endApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, lowerH + 0.04 * S, L.endCapD, 0.055 * S, 2, 2.4));
    const endBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.03 * S, 0.07 * S, L.endCapD + 0.024 * S, 0.022 * S, 1, 2.4));
    for (const [eTag, zSgn] of [['front', 1], ['rear', -1]]) {
        const apron = markNamedPart(makeMesh(`${eTag}_end_apron`, endApronGeo, matBody));
        apron.position.set(0, lowerMidY, zSgn * (L.halfL - L.endCapD * 0.5));
        const belt = makeMesh(`${eTag}_end_belt`, endBeltGeo, matBrass);
        belt.position.set(0, L.beltlineY - 0.015 * S, zSgn * (L.halfL - L.endCapD * 0.5));
        chassisPivot.add(apron, belt);
    }
    endApronGeo.dispose();
    endBeltGeo.dispose();

    // Mount 512px Side Heritage Fleet Crests
    if (sideHostL) {
        mountSurfaceDecal('decal_crest_l', sideHostL, decalCrestMat, [0.96 * S, 0.36 * S], {
            face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    if (sideHostR) {
        mountSurfaceDecal('decal_crest_r', sideHostR, decalCrestMat, [0.96 * S, 0.36 * S], {
            face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // 4. UPPER GLAZED GREENHOUSE PILLARS, WINDOWS & OPEN DOOR VESTIBULES
    const upperH = L.eaveY - L.beltlineY;
    const upperMidY = L.beltlineY + upperH * 0.5;
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, upperH + 0.04 * S, 0.11 * S, 0.022 * S, 2, 2.4));
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, upperH + 0.02 * S, 0.075 * S, 0.014 * S, 1, 2.4));
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.015 * S, 0.14 * S, L.length - 0.18 * S, 0.018 * S, 2, 2.4));
    const sideGlassGeo = makeRoundedBox(0.016 * S, upperH - 0.06 * S, sideSegLen - 0.12 * S, 0.004 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - L.wallT * 0.5);

        const header = makeMesh(`side_header_${sTag}`, headerGeo, matUpper);
        header.position.set(wallX, L.eaveY - 0.04 * S, 0);
        chassisPivot.add(header);

        // Corner & door-jamb posts + mid-bay mullions
        const zPosts = [
            L.halfL - L.endCapD + 0.04 * S,
            L.doorW * 0.5 + 0.03 * S,
            -L.doorW * 0.5 - 0.03 * S,
            -L.halfL + L.endCapD - 0.04 * S
        ];
        for (const [idx, pz] of zPosts.entries()) {
            const post = makeMesh(`cabin_post_${sTag}_${idx}`, cornerPostGeo, matUpper);
            post.position.set(wallX, upperMidY, pz);
            chassisPivot.add(post);
        }

        // Mid-window vertical mullions & side glass panes
        for (const [endTag, zSign] of [['f', 1], ['r', -1]]) {
            const mMid = makeMesh(`window_mullion_${endTag}${sTag}`, mullionGeo, matUpper);
            mMid.position.set(wallX, upperMidY, zSign * sideSegZ);
            const sGlass = makeMesh(`side_glass_${endTag}${sTag}`, sideGlassGeo, matGlass, false);
            sGlass.position.set(sgn * (L.halfW - L.wallT * 0.5), upperMidY, zSign * sideSegZ);
            sGlass.userData.aoOccluder = false;
            chassisPivot.add(mMid, sGlass);
        }
    }
    cornerPostGeo.dispose();
    mullionGeo.dispose();
    headerGeo.dispose();
    sideGlassGeo.dispose();

    // Front & Rear Panoramic Windshields + Destination Roll-Sign Boxes
    const endHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, 0.24 * S, L.endCapD * 0.72, 0.03 * S, 2, 2.4));
    const endGlassGeo = makeRoundedBox(L.width - 0.26 * S, upperH - 0.12 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const endMullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, upperH - 0.04 * S, 0.075 * S, 0.012 * S, 1, 2.4));
    const destBoxGeo = makeRecessedPanel(0.92 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.035 * S, 0.008 * S);

    for (const [eTag, zSgn] of [['front', 1], ['rear', -1]]) {
        const endZ = zSgn * (L.halfL - L.endCapD * 0.36);
        const eHeader = makeMesh(`${eTag}_windshield_header`, endHeaderGeo, matUpper);
        eHeader.position.set(0, L.eaveY - 0.06 * S, endZ);

        const eGlass = makeMesh(`${eTag}_windshield_glass`, endGlassGeo, matGlass, false);
        eGlass.position.set(0, upperMidY - 0.02 * S, zSgn * (L.halfL - L.endCapD * 0.42));
        eGlass.userData.aoOccluder = false;

        for (const sgn of [-1, 1]) {
            const em = makeMesh(`${eTag}_windshield_mullion_${sgn > 0 ? 'l' : 'r'}`, endMullionGeo, matUpper);
            em.position.set(sgn * 0.36 * S, upperMidY - 0.02 * S, zSgn * (L.halfL - L.endCapD * 0.40));
            chassisPivot.add(em);
        }

        const dBox = makeMesh(`${eTag}_dest_bezel`, destBoxGeo, matBrass);
        if (zSgn < 0) dBox.rotation.y = Math.PI;
        dBox.position.set(0, L.eaveY + 0.04 * S, zSgn * (L.halfL - 0.05 * S));
        chassisPivot.add(eHeader, eGlass, dBox);

        mountSurfaceDecal(`decal_dest_${eTag}`, dBox, decalDestMat, [0.82 * S, 0.16 * S], {
            face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }
    endHeaderGeo.dispose();
    endGlassGeo.dispose();
    endMullionGeo.dispose();
    destBoxGeo.dispose();

    // 5. ARTICULATED SLIDING PASSENGER DOORS (PRISMATIC SLIDE INTO RECESSED CABIN)
    const doorH = L.eaveY - L.floorY - 0.12 * S;
    const doorLowH = lowerH - 0.04 * S;
    const doorUpH = doorH - doorLowH;
    const doorLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorLowH, L.doorW - 0.04 * S, 0.012 * S, 1, 2.4));
    const doorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorUpH, 0.07 * S, 0.010 * S, 1, 2.4));
    const doorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.08 * S, L.doorW - 0.04 * S, 0.010 * S, 1, 2.4));
    const doorGlassGeo = makeRoundedBox(0.014 * S, doorUpH - 0.08 * S, L.doorW - 0.16 * S, 0.003 * S, 1, 2.4);
    const handleGeo = makeRoundedBox(0.024 * S, 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${sTag}_pivot`, chassisPivot, [sgn * (L.halfW - 0.012 * S), L.floorY + 0.04 * S, 0], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.doorSlideMax] }, defaultOpenRatio: doorOpen
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${sTag}_offset`, { rot: [0, 0, 0], pos: [0, 0, doorOpen * L.doorSlideMax] });

        const dLow = makeMesh(`door_panel_${sTag}`, doorLowGeo, matBody);
        dLow.position.set(0, doorLowH * 0.5, 0);
        const dTop = makeMesh(`door_top_${sTag}`, doorTopGeo, matUpper);
        dTop.position.set(0, doorH - 0.04 * S, 0);
        const dGlass = makeMesh(`door_glass_${sTag}`, doorGlassGeo, matGlass, false);
        dGlass.position.set(0, doorLowH + doorUpH * 0.5, 0);
        dGlass.userData.aoOccluder = false;
        const dHandle = makeMesh(`door_handle_${sTag}`, handleGeo, matBrass);
        dHandle.position.set(sgn * 0.038 * S, doorLowH + 0.06 * S, L.doorW * 0.34);
        dOff.add(dLow, dTop, dGlass, dHandle);

        for (const zS of [-1, 1]) {
            const stile = makeMesh(`door_stile_${sTag}_${zS > 0 ? 'f' : 'r'}`, doorStileGeo, matUpper);
            stile.position.set(0, doorLowH + doorUpH * 0.5, zS * (L.doorW * 0.5 - 0.055 * S));
            dOff.add(stile);
        }
    }
    doorLowGeo.dispose();
    doorStileGeo.dispose();
    doorTopGeo.dispose();
    doorGlassGeo.dispose();
    handleGeo.dispose();

    // 6. FULL PASSENGER CABIN INTERIOR & DRIVER CONTROLS
    const benchLen = sideSegLen - 0.24 * S;
    const benchSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.065 * S, benchLen, 0.016 * S, 2, 2.4));
    const benchBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.42 * S, benchLen, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const [eTag, zSgn] of [['f', 1], ['r', -1]]) {
            const bZ = zSgn * (sideSegZ - 0.04 * S);
            const seat = makeMesh(`bench_seat_${eTag}${sTag}`, benchSeatGeo, matWood);
            seat.position.set(sgn * (L.halfW - 0.30 * S), L.floorY + 0.42 * S, bZ);
            const back = makeMesh(`bench_back_${eTag}${sTag}`, benchBackGeo, matWood);
            back.position.set(sgn * (L.halfW - 0.13 * S), L.floorY + 0.64 * S, bZ);
            chassisPivot.add(seat, back);
            makeStrutBetween(`stanchion_${eTag}${sTag}`, [sgn * (L.halfW - 0.48 * S), L.floorY + 0.04 * S, zSgn * (L.doorW * 0.56)], [sgn * (L.halfW - 0.48 * S), L.eaveY + 0.02 * S, zSgn * (L.doorW * 0.56)], 0.018 * S, matBrass, { parent: chassisPivot });
        }
        makeStrutBetween(`overhead_grab_rail_${sTag}`, [sgn * 0.46 * S, L.eaveY - 0.14 * S, -L.halfL + 0.72 * S], [sgn * 0.46 * S, L.eaveY - 0.14 * S, L.halfL - 0.72 * S], 0.015 * S, matBrass, { parent: chassisPivot });
    }
    benchSeatGeo.dispose();
    benchBackGeo.dispose();

    // Front Driver Master Controller Console (+Z) & Rear Conductor Desk (-Z)
    const cabDeskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.74 * S, 0.32 * S, 0.028 * S, 2, 2.4));
    const frontDesk = markNamedPart(makeMesh('driver_console_front', cabDeskGeo, matIron));
    frontDesk.position.set(0, L.floorY + 0.38 * S, L.halfL - L.endCapD - 0.16 * S);
    const rearDesk = makeMesh('conductor_console_rear', cabDeskGeo, matIron);
    rearDesk.position.set(0, L.floorY + 0.38 * S, -L.halfL + L.endCapD + 0.16 * S);
    cabDeskGeo.dispose();
    chassisPivot.add(frontDesk, rearDesk);

    mountSurfaceDecal('decal_driver_gauges', frontDesk, decalDashMat, [0.54 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Brass throttle controller drum & crank handle
    const ctrlDrumGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.24 * S], [0.08 * S, 0.28 * S], [0, 0.28 * S]], lodSeg(10, 8));
    const ctrlDrum = makeMesh('driver_controller_drum', ctrlDrumGeo, matBrass);
    ctrlDrum.position.set(0.28 * S, L.floorY + 0.74 * S, L.halfL - L.endCapD - 0.18 * S);
    ctrlDrumGeo.dispose();
    const ctrlArm = makeMesh('driver_controller_handle', makeRoundedBox(0.18 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
    ctrlArm.position.set(0.20 * S, L.floorY + 1.02 * S, L.halfL - L.endCapD - 0.18 * S);
    chassisPivot.add(ctrlDrum, ctrlArm);

    // Interior warm dome ceiling lights
    const domeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.04 * S], [0.06 * S, 0.07 * S], [0, 0.08 * S]], lodSeg(10, 8));
    domeGeo.rotateX(Math.PI);
    for (const [idx, lz] of [-L.halfL * 0.45, 0, L.halfL * 0.45].entries()) {
        const lamp = makeMesh(`cabin_dome_lamp_${idx}`, domeGeo, matCabinLamp, false);
        lamp.position.set(0, L.roofY - 0.04 * S, lz);
        chassisPivot.add(lamp);
    }
    domeGeo.dispose();

    // 7. CLERESTORY ROOF, VENTILATORS, ASYMMETRIC GONG/CONDUIT & OPTIONAL PANTOGRAPH
    const roofDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.20 * S, L.length + 0.06 * S, 0.065 * S, 2, 2.3));
    const roofDeck = markNamedPart(makeMesh('tram_main_roof', roofDeckGeo, matRoof));
    roofDeck.position.set(0, L.eaveY + 0.10 * S, 0);
    roofDeckGeo.dispose();
    chassisPivot.add(roofDeck);

    const clereLen = L.length * 0.74;
    const clereGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.26 * S, clereLen, 0.042 * S, 2, 2.3));
    const clerestory = markNamedPart(makeMesh('roof_clerestory', clereGeo, matUpper));
    clerestory.position.set(0, L.roofY + 0.12 * S, 0);
    clereGeo.dispose();

    const clereCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.08 * S, clereLen + 0.12 * S, 0.028 * S, 2, 2.3));
    const clereCap = makeMesh('roof_clerestory_cap', clereCapGeo, matRoof);
    clereCap.position.set(0, L.clerestoryTopY - 0.02 * S, 0);
    clereCapGeo.dispose();
    chassisPivot.add(clerestory, clereCap);

    // Dual roof resistor/HVAC louvered pods (top-down silhouette richness)
    const podGeo = makeRecessedPanel(0.76 * S, 0.14 * S, 0.86 * S, 0.05 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' });
    for (const [pTag, pz] of [['f', clereLen * 0.30], ['r', -clereLen * 0.30]]) {
        const pod = makeMesh(`roof_resistor_pod_${pTag}`, podGeo, matIron);
        pod.position.set(0, L.clerestoryTopY + 0.07 * S, pz);
        chassisPivot.add(pod);
    }
    podGeo.dispose();

    // Hero Asymmetry: Roof conduit pipe (+X left roof deck), brass front-right warning gong (-X brow), and front-left side mirror (+X)
    makeStrutBetween('roof_power_conduit', [0.76 * S, L.roofY + 0.02 * S, -clereLen * 0.44], [0.76 * S, L.roofY + 0.02 * S, clereLen * 0.44], 0.022 * S, matBrass, { parent: chassisPivot });

    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell, 0], [L.rBell * 0.94, 0.04 * S], [L.rBell * 0.68, 0.075 * S], [0, 0.085 * S]
    ], lodSeg(12, 8));
    bellGeo.rotateX(Math.PI * 0.5);
    const roofBell = makeMesh('front_warning_bell', bellGeo, matBrass);
    roofBell.position.set(-0.62 * S, L.eaveY + 0.12 * S, L.halfL + 0.01 * S);
    bellGeo.dispose();
    chassisPivot.add(roofBell);

    // Driver-side exterior brass mirror (+X front-left)
    makeStrutBetween('mirror_arm_l', [L.halfW - 0.02 * S, L.beltlineY + 0.42 * S, L.halfL - 0.24 * S], [L.halfW + 0.16 * S, L.beltlineY + 0.48 * S, L.halfL - 0.14 * S], 0.014 * S, matBrass, { parent: chassisPivot });
    const mirrorHousing = makeMesh('driver_mirror_l', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.24 * S, 0.14 * S, 0.012 * S, 1, 2.4)), matBrass);
    mirrorHousing.position.set(L.halfW + 0.16 * S, L.beltlineY + 0.48 * S, L.halfL - 0.14 * S);
    chassisPivot.add(mirrorHousing);

    // Optional Articulated Diamond Pantograph (structure knob adds/removes meshes)
    if (hasPantograph) {
        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, L.clerestoryTopY + 0.02 * S, 0], {
            role: 'pantograph_raise', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 10] }
        }));
        const pantoTilt = -0.06 - doorOpen * 0.12;
        const pantoOff = makeOffsetGroup(pantoPivot, 'pantograph_offset', { rot: [pantoTilt, 0, 0], pos: [0, 0, 0] });

        const insGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.036 * S, 0.03 * S], [0.048 * S, 0.055 * S], [0.036 * S, 0.08 * S], [0.044 * S, 0.10 * S], [0, 0.10 * S]
        ], lodSeg(10, 8));
        for (const [ix, iz] of [[0.34 * S, 0.26 * S], [-0.34 * S, 0.26 * S], [0.34 * S, -0.26 * S], [-0.34 * S, -0.26 * S]]) {
            const ins = makeMesh(`panto_insulator_${ix > 0 ? 'l' : 'r'}_${iz > 0 ? 'f' : 'r'}`, insGeo, matRubber);
            ins.position.set(ix, 0, iz);
            pantoOff.add(ins);
        }
        insGeo.dispose();

        const baseFrame = makeMesh('panto_base_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.045 * S, 0.60 * S, 0.01 * S, 1, 2.4)), matIron);
        baseFrame.position.set(0, 0.11 * S, 0);
        pantoOff.add(baseFrame);

        const pMidY = 0.56 * S;
        const pTopY = 0.96 * S;
        const pKneeZ = 0.44 * S;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.30 * S;
            const kx = sgn * 0.24 * S;
            const tx = sgn * 0.28 * S;
            makeStrutBetween(`panto_lower_f_${sTag}`, [bx, 0.12 * S, 0.14 * S], [kx, pMidY, pKneeZ], 0.018 * S, matSteel, { parent: pantoOff });
            makeStrutBetween(`panto_lower_r_${sTag}`, [bx, 0.12 * S, -0.14 * S], [kx, pMidY, -pKneeZ], 0.018 * S, matSteel, { parent: pantoOff });
            makeStrutBetween(`panto_upper_f_${sTag}`, [kx, pMidY, pKneeZ], [tx, pTopY, 0.08 * S], 0.015 * S, matSteel, { parent: pantoOff });
            makeStrutBetween(`panto_upper_r_${sTag}`, [kx, pMidY, -pKneeZ], [tx, pTopY, -0.08 * S], 0.015 * S, matSteel, { parent: pantoOff });
        }
        makeStrutBetween('panto_cross_f', [-0.24 * S, pMidY, pKneeZ], [0.24 * S, pMidY, pKneeZ], 0.014 * S, matBrass, { parent: pantoOff });
        makeStrutBetween('panto_cross_r', [-0.24 * S, pMidY, -pKneeZ], [0.24 * S, pMidY, -pKneeZ], 0.014 * S, matBrass, { parent: pantoOff });

        // Collector shoe bow & curved horns
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.036 * S, 0.075 * S, 0.008 * S, 1, 2.4));
        const shoeF = makeMesh('panto_collector_f', shoeGeo, matBrass);
        shoeF.position.set(0, pTopY + 0.02 * S, 0.07 * S);
        const shoeR = makeMesh('panto_collector_r', shoeGeo, matBrass);
        shoeR.position.set(0, pTopY + 0.02 * S, -0.07 * S);
        shoeGeo.dispose();
        pantoOff.add(shoeF, shoeR);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`panto_horn_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.56 * S, pTopY + 0.02 * S, 0], [sgn * 0.72 * S, pTopY - 0.06 * S, 0], 0.013 * S, matSteel, { parent: pantoOff });
        }
    } else {
        // Streamlined heritage battery/cable ventilator cowling
        const cowl = makeMesh('roof_cable_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.16 * S, 1.05 * S, 0.04 * S, 2, 2.4)), matBrass);
        cowl.position.set(0, L.clerestoryTopY + 0.06 * S, 0);
        chassisPivot.add(cowl);
    }

    // 8. CYCLOPS HEADLIGHT (+Z) & MARKER/TAILLIGHTS (+Z / -Z)
    const hlHousingGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.78, 0], [L.rHeadlight, 0.09 * S], [L.rHeadlight * 1.06, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(14, 10));
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('cyclops_headlight_housing', hlHousingGeo, matBrass));
    hlHousing.position.set(0, L.floorY + lowerH * 0.44, L.halfL - 0.04 * S);
    hlHousingGeo.dispose();

    const hlLensGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.88, 0], [L.rHeadlight * 0.80, 0.03 * S], [0, 0.04 * S]], lodSeg(12, 8));
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('cyclops_headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, L.floorY + lowerH * 0.44, L.halfL + 0.09 * S);
    hlLensGeo.dispose();
    chassisPivot.add(hlHousing, hlLens);

    const markerBezelGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.025 * S, 1, 2.4);
    const markerLensGeo = makeRoundedBox(0.095 * S, 0.095 * S, 0.028 * S, 0.016 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const fBezel = makeMesh(`front_marker_bezel_${sTag}`, markerBezelGeo, matBrass);
        fBezel.position.set(sgn * 0.76 * S, L.floorY + 0.24 * S, L.halfL - 0.01 * S);
        const fLens = makeMesh(`front_marker_lens_${sTag}`, markerLensGeo, matHeadlight, false);
        fLens.position.set(sgn * 0.76 * S, L.floorY + 0.24 * S, L.halfL + 0.02 * S);

        const rBezel = makeMesh(`rear_taillight_bezel_${sTag}`, markerBezelGeo, matBrass);
        rBezel.position.set(sgn * 0.76 * S, L.floorY + 0.28 * S, -L.halfL + 0.01 * S);
        const rLens = makeMesh(`rear_taillight_lens_${sTag}`, markerLensGeo, matTaillight, false);
        rLens.position.set(sgn * 0.76 * S, L.floorY + 0.28 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(fBezel, fLens, rBezel, rLens);
    }
    markerBezelGeo.dispose();
    markerLensGeo.dispose();

    // 9. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.36 * S, L.halfL - L.endCapD - 0.56 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });

    const seatSpecs = [
        ['passenger_seat_1', L.halfW - 0.32 * S, sideSegZ + 0.26 * S, -Math.PI * 0.5],
        ['passenger_seat_2', L.halfW - 0.32 * S, sideSegZ - 0.26 * S, -Math.PI * 0.5],
        ['passenger_seat_3', -L.halfW + 0.32 * S, sideSegZ + 0.26 * S, Math.PI * 0.5],
        ['passenger_seat_4', -L.halfW + 0.32 * S, sideSegZ - 0.26 * S, Math.PI * 0.5],
        ['passenger_seat_5', L.halfW - 0.32 * S, -sideSegZ, -Math.PI * 0.5],
        ['passenger_seat_6', -L.halfW + 0.32 * S, -sideSegZ, Math.PI * 0.5]
    ];
    for (const [sName, sx, sz, sYaw] of seatSpecs) {
        addSocket(sName, chassisPivot, [sx, L.floorY + 0.46 * S, sz], [0, sYaw, 0], {
            accepts: ['character_rider']
        });
    }

    addAutoCollider(chassisPivot, {
        name: 'col_tram_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
    });

    const rigMetrics = {
        wheelRadius: Number(L.rWheel.toFixed(4)),
        wheelbase: Number((L.bogieZ * 2).toFixed(4))
    };

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics
    });
}
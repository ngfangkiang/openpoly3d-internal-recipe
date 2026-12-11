// Asset: armored_troop_railcar | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated bogies, sliding armored doors, cupola hatch & elevated roof turret
// Pivot: bottom-center | Forward: +Z | Grounded on flanged rail wheels

export const meta = {
    id: 'armored_troop_railcar',
    name: 'Armored Troop Railcar',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'turret_weapon'],
    sceneTags: ['military', 'armored_train', 'railcar', 'troop_transport', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'iron_grey', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Armored Railcar',
            values: { colorway: 'olive_drab', accentColor: '', carLength: 6.4, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Recon',
            values: { colorway: 'desert_sand', accentColor: '', carLength: 5.6, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Assault Deployed',
            values: { colorway: 'iron_grey', accentColor: '', carLength: 7.4, hasRoofTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Patrol Railcar',
            values: { colorway: 'iron_grey', accentColor: '#FF9E2C', carLength: 6.7, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Supply Car Open',
            values: { colorway: 'olive_drab', accentColor: '#D4A24C', carLength: 6.1, hasRoofTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_locomotive_engine', 'heavy_rail_artillery_car', 'tactical_rail_bridge_span', 'armored_troop_commander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, buildElevatedTurret,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'iron_grey', 'desert_sand'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.6, 7.4, 6.4);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            armor: '#4E5D47', armorDark: '#3A4635', trim: '#2A2F35',
            steel: '#8D98A4', brass: '#D4A24C', stripe: '#D9A738', light: '#FF9E2C'
        },
        iron_grey: {
            armor: '#505862', armorDark: '#394049', trim: '#23282E',
            steel: '#9BA6B2', brass: '#C89B4B', stripe: '#C9443B', light: '#00E5FF'
        },
        desert_sand: {
            armor: '#B69E74', armorDark: '#8E7854', trim: '#38342E',
            steel: '#969DA3', brass: '#C99645', stripe: '#B84A32', light: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        hullW: 2.38 * S,
        hullHalfW: 1.19 * S,
        roofW: 1.94 * S,
        roofHalfW: 0.97 * S,
        rWheel: 0.36 * S,
        wheelThick: 0.14 * S,
        trackHalfW: 0.72 * S,
        bogieZ: carLength * 0.30 * S,
        bogieHalfSpan: 0.68 * S,
        underframeY: 0.84 * S,
        underframeH: 0.24 * S,
        deckY: 1.06 * S,
        beltY: 1.98 * S,
        roofY: 2.68 * S,
        doorW: 1.04 * S,
        doorHalfW: 0.52 * S,
        doorH: 1.48 * S,
        doorSlideMax: 0.88 * S,
        cupolaZ: carLength * 0.27 * S,
        rCupola: 0.38 * S,
        turretZ: -carLength * 0.08 * S,
        rBuffer: 0.14 * S,
        rBarrel: 0.048 * S,
        hasRoofTurret
    });

    const matArmor = makeMat('mat_railcar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_railcar_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.62, metalness: 0.22, hdrMetalness: 0.38,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_railcar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.12, microKind: 'metal'
    });
    const matSteel = makeMat('mat_railcar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRailWheel = makeMat('mat_railcar_wheel', 'metal_hardware', {
        color: '#6E7782', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_railcar_wheel_hub', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.36, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_railcar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_railcar_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_railcar_wood', 'wood_natural', {
        color: '#7A5434', roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matGlass = makeMat('mat_railcar_glass', 'glass_clear', {
        color: '#7AC0DC', roughness: 0.10, metalness: 0.20,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_railcar_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_railcar_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_railcar_cabin_glow', 'emissive_core', {
        color: '#FFBE6B', roughness: 0.20, metalness: 0.02,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_railcar_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.68, w - 32, h * 0.14);
        ctx.fillStyle = '#1E2228';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            const sx = 24 + i * 32;
            ctx.moveTo(sx, h * 0.68);
            ctx.lineTo(sx + 16, h * 0.68);
            ctx.lineTo(sx + 4, h * 0.82);
            ctx.lineTo(sx - 12, h * 0.82);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#F2F4F6';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.50);
        ctx.lineTo(84, h * 0.22);
        ctx.lineTo(122, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#F2F4F6';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RC-07', 148, h * 0.38, w - 172);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('ARMORED TROOP DIV', 150, h * 0.58, w - 176);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const decalRoofId = makeCanvasDecal('decal_railcar_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F4F6';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2F4F6';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.54, w - 80);
    }, { width: 256, height: 256, roughness: 0.56, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_railcar_armor) matByName.mat_railcar_armor.color.set(p.armor);
        if (matByName.mat_railcar_armor_dark) matByName.mat_railcar_armor_dark.color.set(p.armorDark);
        if (matByName.mat_railcar_trim) matByName.mat_railcar_trim.color.set(p.trim);
        if (matByName.mat_railcar_steel) matByName.mat_railcar_steel.color.set(p.steel);
        if (matByName.mat_railcar_brass) matByName.mat_railcar_brass.color.set(p.brass);
        if (matByName.mat_railcar_headlight) {
            matByName.mat_railcar_headlight.color.set(lx);
            setDayEmissive(matByName.mat_railcar_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_railcar_headlight, lx, 1.55);
        }
    });

    // 1. Single-Root Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 2. Heavy Steel Rail Underframe, Sills & Asymmetric Underbody Equipment
    const underframe = markNamedPart(makeMesh(
        'railcar_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.96, L.underframeH, L.length, 0.028 * S, 2, 2.4)),
        matTrim
    ));
    underframe.position.set(0, L.underframeY + L.underframeH * 0.5, 0);
    chassisPivot.add(underframe);

    const floorDeck = makeMesh(
        'armored_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 1.02, 0.09 * S, L.length * 0.98, 0.018 * S, 2, 2.5)),
        matArmorDark
    );
    floorDeck.position.set(0, L.deckY, 0);
    chassisPivot.add(floorDeck);

    // Side running-board steps under midship troop doors
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stepBar = makeMesh(`entry_step_${side}`, makeRoundedBox(0.18 * S, 0.05 * S, L.doorW * 1.12, 0.012 * S, 2, 2.4), matSteel);
        stepBar.position.set(sgn * (L.hullHalfW + 0.06 * S), L.underframeY - 0.08 * S, 0);
        chassisPivot.add(stepBar);
        for (const zOff of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`step_hanger_${side}_${zOff > 0 ? 'f' : 'r'}`,
                [sgn * (L.hullHalfW - 0.06 * S), L.underframeY + 0.06 * S, zOff],
                [sgn * (L.hullHalfW + 0.08 * S), L.underframeY - 0.08 * S, zOff],
                0.022 * S, matTrim, { parent: chassisPivot });
        }
    }

    // Asymmetric underbody equipment: Left battery box, Right twin air-brake tanks
    const batteryBox = makeMesh('underbody_battery_box', makeRecessedPanel(0.32 * S, 0.34 * S, 0.96 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '+x' }), matArmorDark);
    batteryBox.position.set(L.hullHalfW - 0.36 * S, L.underframeY - 0.16 * S, 0);
    chassisPivot.add(batteryBox);

    const tankGeo = makeLatheProfile([
        [0, -0.46 * S], [0.12 * S, -0.44 * S], [0.15 * S, -0.36 * S],
        [0.15 * S, 0.36 * S], [0.12 * S, 0.44 * S], [0, 0.46 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [-0.28 * S, -0.62 * S].entries()) {
        const airTank = makeMesh(`underbody_air_tank_${idx + 1}`, tankGeo, matTrim);
        airTank.position.set(-L.hullHalfW - xOff, L.underframeY - 0.14 * S, 0);
        chassisPivot.add(airTank);
    }
    tankGeo.dispose();

    // 3. Dual 4-Wheel Articulated Rail Bogies & Flanged Steel Wheels
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.5],
        [L.rWheel * 0.36, -L.wheelThick * 0.5],
        [L.rWheel * 0.42, -L.wheelThick * 0.32],
        [L.rWheel * 0.78, -L.wheelThick * 0.32],
        [L.rWheel * 0.86, -L.wheelThick * 0.5],
        [L.rWheel + 0.048 * S, -L.wheelThick * 0.5],
        [L.rWheel + 0.048 * S, -L.wheelThick * 0.28],
        [L.rWheel, -L.wheelThick * 0.18],
        [L.rWheel * 0.98, L.wheelThick * 0.5],
        [L.rWheel * 0.78, L.wheelThick * 0.5],
        [L.rWheel * 0.74, L.wheelThick * 0.26],
        [L.rWheel * 0.40, L.wheelThick * 0.26],
        [L.rWheel * 0.34, L.wheelThick * 0.5],
        [0, L.wheelThick * 0.5]
    ], 18);
    wheelGeo.rotateZ(-Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.02 * S], [0.12 * S, -0.02 * S], [0.11 * S, 0.08 * S], [0.07 * S, 0.10 * S], [0, 0.10 * S]
    ], 10);
    hubGeo.rotateZ(-Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.04 * S], [0.072 * S, 0.07 * S],
        [0.095 * S, 0.11 * S], [0.072 * S, 0.14 * S], [0.095 * S, 0.18 * S],
        [0.072 * S, 0.21 * S], [0.095 * S, 0.25 * S], [0.085 * S, 0.28 * S], [0, 0.28 * S]
    ], 10);

    for (const [bTag, zBogie] of [['f', L.bogieZ], ['r', -L.bogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, zBogie], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        // Central bolster & kingpin connecting bogie solidly into underframe
        const bolster = makeMesh(`bogie_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.28, 0.22 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matTrim);
        bolster.position.set(0, 0.24 * S, 0);
        const kingpin = makeMesh(`bogie_kingpin_${bTag}`, makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.03 * S, 2, 2.4), matSteel);
        kingpin.position.set(0, 0.42 * S, 0);
        bogiePivot.add(bolster, kingpin);

        // Twin sideframes, journal boxes & coil springs
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frameX = sgn * (L.trackHalfW + 0.17 * S);
            const sideFrame = makeMesh(`bogie_frame_${bTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, L.bogieHalfSpan * 2.38, 0.02 * S, 2, 2.4)), matTrim);
            sideFrame.position.set(frameX, 0.06 * S, 0);
            bogiePivot.add(sideFrame);

            const armorSkirt = makeMesh(`bogie_armor_guard_${bTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.34 * S, L.bogieHalfSpan * 2.52, 0.014 * S, 2, 2.5)), matArmorDark);
            armorSkirt.position.set(sgn * (L.trackHalfW + 0.24 * S), 0.12 * S, 0);
            bogiePivot.add(armorSkirt);

            const coil = makeMesh(`bogie_spring_${bTag}${side}`, springGeo, matSteel);
            coil.position.set(frameX, 0.12 * S, 0);
            bogiePivot.add(coil);

            for (const [axIdx, zLocal] of [[1, L.bogieHalfSpan], [2, -L.bogieHalfSpan]]) {
                const journal = makeMesh(`journal_box_${bTag}${side}${axIdx}`, makeRoundedBox(0.16 * S, 0.22 * S, 0.24 * S, 0.018 * S, 2, 2.4), matArmorDark);
                journal.position.set(frameX + sgn * 0.02 * S, 0, zLocal);
                bogiePivot.add(journal);
            }
        }

        // 2 axles = 4 flanged wheels per bogie
        for (const [axIdx, zLocal] of [[1, L.bogieHalfSpan], [2, -L.bogieHalfSpan]]) {
            makeStrutBetween(`rail_axle_${bTag}${axIdx}`,
                [-L.trackHalfW - 0.16 * S, 0, zLocal], [L.trackHalfW + 0.16 * S, 0, zLocal],
                0.058 * S, matSteel, { parent: bogiePivot });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${side}${axIdx}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, zLocal], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wheelMesh = makeMesh(`rail_wheel_${bTag}${side}${axIdx}`, wheelGeo, matRailWheel);
                if (sgn < 0) wheelMesh.rotation.y = Math.PI;
                const hubMesh = makeMesh(`rail_hub_${bTag}${side}${axIdx}`, hubGeo, matWheelHub);
                if (sgn < 0) hubMesh.rotation.y = Math.PI;
                hubMesh.position.set(sgn * 0.04 * S, 0, 0);
                wPivot.add(wheelMesh, hubMesh);
            }
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    springGeo.dispose();

    // 4. Sloped Armored Casemate Hull (Split Front/Rear around True Recessed Troop Vestibule)
    const hullProfile2D = [
        [-L.hullHalfW, 0],
        [L.hullHalfW, 0],
        [L.hullHalfW, L.beltY - L.deckY],
        [L.roofHalfW, L.roofY - L.deckY],
        [-L.roofHalfW, L.roofY - L.deckY],
        [-L.hullHalfW, L.beltY - L.deckY]
    ];
    const bayLen = L.halfL - L.doorHalfW - 0.12 * S;
    const frontBayZ = L.doorHalfW + bayLen * 0.5;
    const rearBayZ = -(L.doorHalfW + bayLen * 0.5);

    const bayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, bayLen, 0.028 * S, {
        axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullFront = markNamedPart(makeMesh('armored_hull_front', bayGeo, matArmor));
    hullFront.position.set(0, L.deckY, frontBayZ);
    const hullRear = markNamedPart(makeMesh('armored_hull_rear', bayGeo, matArmor));
    hullRear.position.set(0, L.deckY, rearBayZ);
    chassisPivot.add(hullFront, hullRear);
    bayGeo.dispose();

    // Recessed midship troop vestibule (core bulkhead + roof bridge + interior benches + overhead cabin lamp)
    const centerRoofBridge = makeMesh(
        'vestibule_roof_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 1.01, 0.24 * S, L.doorW + 0.16 * S, 0.022 * S, 2, 2.4)),
        matArmor
    );
    centerRoofBridge.position.set(0, L.roofY - 0.12 * S, 0);
    chassisPivot.add(centerRoofBridge);

    // Interior core spine wall (deeply recessed so open sliding doors reveal troop seating!)
    const interiorSpine = makeMesh('vestibule_interior_spine', makeRoundedBox(0.32 * S, L.roofY - L.deckY - 0.24 * S, L.doorW + 0.14 * S, 0.016 * S, 1, 2.4), matTrim);
    interiorSpine.position.set(0, L.deckY + (L.roofY - L.deckY - 0.24 * S) * 0.5, 0);
    const cabinStrip = makeMesh('vestibule_overhead_lamp', makeRoundedBox(0.92 * S, 0.04 * S, 0.22 * S, 0.008 * S, 1, 2.6), matCabinGlow, false);
    cabinStrip.position.set(0, L.roofY - 0.26 * S, 0);
    chassisPivot.add(interiorSpine, cabinStrip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const benchSeat = makeMesh(`troop_bench_${side}`, makeRoundedBox(0.34 * S, 0.06 * S, L.doorW * 0.94, 0.012 * S, 1, 2.4), matWood);
        benchSeat.position.set(sgn * 0.36 * S, L.deckY + 0.44 * S, 0);
        const benchLegF = makeMesh(`troop_bench_leg_${side}f`, makeRoundedBox(0.28 * S, 0.42 * S, 0.05 * S, 0.008 * S, 1, 2.4), matTrim);
        benchLegF.position.set(sgn * 0.36 * S, L.deckY + 0.22 * S, 0.36 * S);
        const benchLegR = makeMesh(`troop_bench_leg_${side}r`, makeRoundedBox(0.28 * S, 0.42 * S, 0.05 * S, 0.008 * S, 1, 2.4), matTrim);
        benchLegR.position.set(sgn * 0.36 * S, L.deckY + 0.22 * S, -0.36 * S);
        chassisPivot.add(benchSeat, benchLegF, benchLegR);
    }

    // 5. Articulated Armored Sliding Troop Doors (prismatic_slide along -Z)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Exterior top & bottom steel slide rails
        const topRail = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.08 * S, 0.065 * S, L.doorW * 2.05, 0.012 * S, 1, 2.4), matSteel);
        topRail.position.set(sgn * (L.hullHalfW - 0.08 * S), L.roofY - 0.24 * S, -L.doorW * 0.46);
        const botRail = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.08 * S, 0.065 * S, L.doorW * 2.05, 0.012 * S, 1, 2.4), matSteel);
        botRail.position.set(sgn * (L.hullHalfW + 0.03 * S), L.deckY + 0.05 * S, -L.doorW * 0.46);
        chassisPivot.add(topRail, botRail);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.hullHalfW + 0.03 * S), L.deckY + 0.08 * S, 0], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: 0
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -openAmount * L.doorSlideMax] });

        const doorSlab = makeMesh(`armored_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.doorH, L.doorW * 1.04, 0.018 * S, 2, 2.4)), matArmorDark);
        doorSlab.position.set(0, L.doorH * 0.5, 0);
        const doorSlitFrame = makeMesh(`door_viewport_${side}`, makeRecessedPanel(0.06 * S, 0.24 * S, 0.42 * S, 0.035 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        doorSlitFrame.position.set(sgn * 0.035 * S, L.doorH * 0.72, 0);
        const doorGlass = makeMesh(`door_glass_${side}`, makeRoundedBox(0.02 * S, 0.14 * S, 0.30 * S, 0.004 * S, 1, 2.6), matGlass, false);
        doorGlass.position.set(sgn * 0.048 * S, L.doorH * 0.72, 0);
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.05 * S, 0.26 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBrass);
        doorHandle.position.set(sgn * 0.065 * S, L.doorH * 0.45, 0.38 * S);
        doorHost.add(doorSlab, doorSlitFrame, doorGlass, doorHandle);
    }

    // 6. Armored Firing Ports, Applique Side Armor Plates & Vertical Belt Straps
    const portOffsetsZ = [
        frontBayZ + bayLen * 0.24, frontBayZ - bayLen * 0.22,
        rearBayZ + bayLen * 0.22, rearBayZ - bayLen * 0.24
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, zPos] of portOffsetsZ.entries()) {
            const portFrame = makeMesh(
                `firing_port_${side}_${idx + 1}`,
                makeRecessedPanel(0.08 * S, 0.22 * S, 0.42 * S, 0.036 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            portFrame.position.set(sgn * (L.hullHalfW - 0.01 * S), L.beltY - 0.26 * S, zPos);
            const portGlass = makeMesh(`firing_glass_${side}_${idx + 1}`, makeRoundedBox(0.02 * S, 0.11 * S, 0.28 * S, 0.004 * S, 1, 2.6), matGlass, false);
            portGlass.position.set(sgn * (L.hullHalfW + 0.012 * S), L.beltY - 0.26 * S, zPos);
            chassisPivot.add(portFrame, portGlass);
        }

        // Heavy lower applique armor skirts along front and rear bays
        for (const [bName, zCenter] of [['f', frontBayZ], ['r', rearBayZ]]) {
            const plate = makeMesh(`applique_armor_${bName}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.46 * S, bayLen * 0.90, 0.012 * S, 2, 2.4)), matArmorDark);
            plate.position.set(sgn * (L.hullHalfW + 0.025 * S), L.deckY + 0.30 * S, zCenter);
            chassisPivot.add(plate);
        }
    }

    // Side unit liveries mounted cleanly on front lower hull flanks
    const liveryL = mountSurfaceDecal('livery_side_l', hullFront, decalSideLivery, [1.26 * S, 0.56 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0, -0.34 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    const liveryR = mountSurfaceDecal('livery_side_r', hullFront, decalSideLivery, [1.26 * S, 0.56 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.34 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    if (liveryL) liveryL.renderOrder = 2;
    if (liveryR) liveryR.renderOrder = 2;

    // 7. Front (+Z) & Rear (-Z) Buffer Beams, Couplers, Gangway Doors, Lights & Track Plow
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.22 * S], [L.rBuffer, 0.24 * S], [L.rBuffer, 0.30 * S], [0, 0.30 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);

    const couplerPts = [[-0.12 * S, -0.10 * S], [0.12 * S, -0.10 * S], [0.16 * S, 0.06 * S], [0.08 * S, 0.14 * S], [-0.08 * S, 0.14 * S], [-0.16 * S, 0.06 * S]];
    const couplerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(couplerPts, 0.34 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.02 * S }));

    for (const [endTag, dirZ] of [['front', 1], ['rear', -1]]) {
        const zEnd = dirZ * L.halfL;
        const bufferBeam = makeMesh(`buffer_beam_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 1.04, 0.30 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
        bufferBeam.position.set(0, L.underframeY + 0.12 * S, zEnd + dirZ * 0.05 * S);
        chassisPivot.add(bufferBeam);

        const coupler = makeMesh(`rail_coupler_${endTag}`, couplerGeo, matSteel);
        coupler.position.set(0, L.underframeY + 0.04 * S, zEnd + dirZ * 0.24 * S);
        chassisPivot.add(coupler);

        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`rail_buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            buf.position.set(sgn * 0.78 * S, L.underframeY + 0.12 * S, zEnd + dirZ * 0.10 * S);
            if (dirZ < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);

            // Armored slit headlamps (front) & red tail lamps (rear)
            const lampY = L.deckY + 0.52 * S;
            const lampBezel = makeMesh(`end_lamp_bezel_${endTag}_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.08 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: dirZ > 0 ? '+z' : '-z' }), matTrim);
            lampBezel.position.set(sgn * 0.78 * S, lampY, zEnd - dirZ * 0.10 * S);
            const lampLens = makeMesh(`end_lamp_lens_${endTag}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.15 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.6), dirZ > 0 ? matLight : matTailLight, false);
            lampLens.position.set(sgn * 0.78 * S, lampY, zEnd - dirZ * 0.072 * S);
            chassisPivot.add(lampBezel, lampLens);
        }

        // Armored end gangway bulkhead door
        const gangway = makeMesh(`end_gangway_${endTag}`, makeRecessedPanel(0.82 * S, 1.38 * S, 0.10 * S, 0.06 * S, 0.05 * S, 0.012 * S, { upAxis: dirZ > 0 ? '+z' : '-z' }), matArmorDark);
        gangway.position.set(0, L.deckY + 0.76 * S, zEnd - dirZ * 0.08 * S);
        chassisPivot.add(gangway);

        // Brake air hose loop
        const hose = makeMesh(`brake_hose_${endTag}`, makeTaperedTube([
            [0.34 * S, L.underframeY, zEnd + dirZ * 0.08 * S],
            [0.38 * S, L.underframeY - 0.24 * S, zEnd + dirZ * 0.22 * S],
            [0.24 * S, L.underframeY - 0.30 * S, zEnd + dirZ * 0.18 * S]
        ], 0.026 * S, 8, 8), matRubber);
        chassisPivot.add(hose);
    }
    bufferGeo.dispose();
    couplerGeo.dispose();

    // Front heavy track-sweeper armored deflector plow
    const plowPts = [[-L.hullHalfW * 0.92, 0], [0, 0.42 * S], [L.hullHalfW * 0.92, 0], [L.hullHalfW * 0.76, -0.14 * S], [0, 0.18 * S], [-L.hullHalfW * 0.76, -0.14 * S]];
    const trackPlow = makeMesh('front_track_plow', bakeConvexEdgeHighlight(makeBeveledExtrude(plowPts, 0.38 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.02 * S })), matTrim);
    trackPlow.position.set(0, L.underframeY - 0.26 * S, L.halfL + 0.02 * S);
    chassisPivot.add(trackPlow);

    // 8. Roof Deck, Catwalk, Commander Observation Cupola (Articulated Hatch) & Back-3/4 Polish
    const catwalk = makeMesh('roof_catwalk', makeRoundedBox(0.56 * S, 0.04 * S, L.length * 0.86, 0.008 * S, 1, 2.4), matTrim);
    catwalk.position.set(0, L.roofY + 0.02 * S, 0);
    chassisPivot.add(catwalk);

    // Roof tactical ID stencil on forward roof deck (top-down polish)
    const roofDecal = mountSurfaceDecal('roof_tactical_id', hullFront, decalRoofId, [0.84 * S, 0.84 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.24 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    if (roofDecal) roofDecal.renderOrder = 2;

    // Forward armored Commander Observation Cupola + Hinged Hatch
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 1.12, 0], [L.rCupola * 1.04, 0.08 * S],
        [L.rCupola, 0.26 * S], [L.rCupola * 0.88, 0.28 * S], [0, 0.28 * S]
    ], 12);
    const cupolaBase = markNamedPart(makeMesh('commander_cupola', cupolaBaseGeo, matArmorDark));
    cupolaBase.position.set(0, L.roofY - 0.02 * S, L.cupolaZ);
    chassisPivot.add(cupolaBase);
    cupolaBaseGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const vision = makeMesh(`cupola_periscope_${i + 1}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.06 * S, 0.008 * S, 1, 2.6), matGlass, false);
        vision.position.set(Math.sin(ang) * (L.rCupola * 0.96), L.roofY + 0.16 * S, L.cupolaZ + Math.cos(ang) * (L.rCupola * 0.96));
        vision.rotation.y = ang;
        chassisPivot.add(vision);
    }

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.roofY + 0.26 * S, L.cupolaZ - L.rCupola * 0.86], {
        role: 'roof_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.35, 0, 0] });
    const hatchLidGeo = makeLatheProfile([[0, 0], [L.rCupola * 0.92, 0], [L.rCupola * 0.86, 0.07 * S], [0, 0.07 * S]], 12);
    const hatchLid = makeMesh('cupola_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.86);
    hatchHost.add(hatchLid);
    hatchLidGeo.dispose();

    // 9. Optional Elevated Roof Autocannon Turret vs. Armored Supply Rack (Structure Knob)
    let turretRes = null;
    if (L.hasRoofTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofY - 0.02 * S,
            turretZ: L.turretZ,
            cockpitRoofY: L.roofY + 0.34 * S,
            driverSeatZ: L.cupolaZ,
            pivotName: 'turret_pivot',
            barrelOffsetZ: 0.16 * S,
            trunnionHeight: 0.28 * S,
            cradleHalfW: 0.26 * S,
            recoilStroke: 0.18 * S
        }, { frame: matTrim, trim: matSteel, armor: matArmorDark });

        const receiverW = turretRes.cradleInnerHalfW * 1.82;
        const turretMantlet = markNamedPart(makeMesh(
            'turret_receiver',
            bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.30 * S, 0.68 * S, 0.024 * S, 2, 2.4)),
            matArmor
        ));
        turretMantlet.position.set(0, 0.04 * S, 0.02 * S);
        turretRes.barrelPitch.add(turretMantlet);

        // Coaxial optics pod on left cheek & closed ammo drum on right cheek
        const opticPod = makeMesh('turret_optic_pod', makeRecessedPanel(0.14 * S, 0.14 * S, 0.24 * S, 0.022 * S, 0.03 * S, 0.006 * S), matTrim);
        opticPod.position.set(receiverW * 0.5 + 0.06 * S, 0.08 * S, 0.12 * S);
        const opticLens = makeMesh('turret_searchlight_lens', makeRoundedBox(0.08 * S, 0.08 * S, 0.02 * S, 0.008 * S, 1, 2.6), matLight, false);
        opticLens.position.set(receiverW * 0.5 + 0.06 * S, 0.08 * S, 0.23 * S);
        turretRes.barrelPitch.add(opticPod, opticLens);

        const drumGeo = makeLatheProfile([
            [0, -0.02 * S], [0.14 * S, -0.02 * S], [0.15 * S, 0.02 * S],
            [0.15 * S, 0.14 * S], [0.13 * S, 0.16 * S], [0, 0.16 * S]
        ], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matArmorDark);
        ammoDrum.position.set(-(receiverW * 0.5 + 0.01 * S), 0.02 * S, -0.06 * S);
        turretRes.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        // Recoiling autocannon barrel + perforated muzzle brake
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.35, 0], [L.rBarrel * 1.25, 0.22 * S],
            [L.rBarrel, 0.26 * S], [L.rBarrel * 0.86, 1.12 * S],
            [L.rBarrel * 1.28, 1.14 * S], [L.rBarrel * 1.28, 1.34 * S],
            [L.rBarrel * 0.65, 1.34 * S], [0, 1.30 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('turret_autocannon_barrel', barrelGeo, matSteel));
        barrelMesh.position.set(0, 0.04 * S, 0.22 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0.04 * S, 1.56 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        // Alternative silhouette: low-profile armored roof cargo rack + supply crates
        const rackBase = makeMesh('roof_cargo_rack', makeRecessedPanel(1.36 * S, 0.18 * S, 1.54 * S, 0.08 * S, 0.10 * S, 0.014 * S, { upAxis: '+y' }), matTrim);
        rackBase.position.set(0, L.roofY + 0.08 * S, L.turretZ);
        const crateA = makeMesh('roof_supply_crate_a', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.64 * S, 0.02 * S, 2, 2.4)), matWood);
        crateA.position.set(0.28 * S, L.roofY + 0.24 * S, L.turretZ + 0.22 * S);
        const crateB = makeMesh('roof_supply_crate_b', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.28 * S, 0.52 * S, 0.02 * S, 2, 2.4)), matArmorDark);
        crateB.position.set(-0.30 * S, L.roofY + 0.21 * S, L.turretZ - 0.18 * S);
        chassisPivot.add(rackBase, crateA, crateB);

        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.12 * S, L.turretZ + 0.92 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    // 10. Hero Asymmetry & Back-3/4 Polish (Comms Mast, Dual Exhausts, Rear Ladder & Flank Tool Locker)
    // Left-rear roof radio mast & whip antenna (outside turret sweep)
    const mastZ = -L.halfL + 0.54 * S;
    const radioBox = makeMesh('roof_comms_box', makeRoundedBox(0.32 * S, 0.22 * S, 0.36 * S, 0.02 * S, 2, 2.4), matArmorDark);
    radioBox.position.set(0.64 * S, L.roofY + 0.10 * S, mastZ);
    const whipAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [0.64 * S, L.roofY + 0.18 * S, mastZ],
        [0.66 * S, L.roofY + 0.88 * S, mastZ - 0.06 * S],
        [0.69 * S, L.roofY + 1.46 * S, mastZ - 0.16 * S]
    ], [0.024 * S, 0.012 * S, 0.006 * S], 8, 6), matSteel);
    const beaconTip = makeMesh('comms_beacon_tip', makeRoundedBox(0.05 * S, 0.07 * S, 0.05 * S, 0.014 * S, 1, 2.6), matTailLight, false);
    beaconTip.position.set(0.69 * S, L.roofY + 1.48 * S, mastZ - 0.16 * S);
    chassisPivot.add(radioBox, whipAntenna, beaconTip);

    // Right-rear dual armored diesel exhaust stacks
    const stackGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.38 * S], [0.058 * S, 0.42 * S], [0, 0.40 * S]
    ], 10);
    for (const [idx, zOff] of [0, -0.22 * S].entries()) {
        const stack = makeMesh(`rear_exhaust_stack_${idx + 1}`, stackGeo, matTrim);
        stack.position.set(-0.62 * S, L.roofY - 0.02 * S, mastZ + zOff);
        chassisPivot.add(stack);
    }
    stackGeo.dispose();

    // Left-rear end wall steel roof access ladder
    const ladderGroup = makeGroup('rear_access_ladder');
    const ladderX = 0.68 * S;
    const ladderZ = -L.halfL + 0.04 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.deckY, ladderZ], [ladderX + dx, L.roofY + 0.08 * S, ladderZ + 0.12 * S],
            0.018 * S, matSteel, { parent: ladderGroup });
    }
    for (let i = 0; i < 5; i++) {
        const t = (i + 0.5) / 5;
        const yRung = L.deckY + t * (L.roofY - L.deckY);
        const zRung = ladderZ + t * 0.12 * S;
        makeStrutBetween(`ladder_rung_${i + 1}`,
            [ladderX - 0.14 * S, yRung, zRung], [ladderX + 0.14 * S, yRung, zRung],
            0.014 * S, matSteel, { parent: ladderGroup });
    }
    chassisPivot.add(ladderGroup);

    // Right-rear flank armored tool locker
    const toolLocker = makeMesh('flank_tool_locker', makeRecessedPanel(0.16 * S, 0.36 * S, 0.72 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matBrass);
    toolLocker.position.set(-(L.hullHalfW + 0.05 * S), L.deckY + 0.34 * S, rearBayZ - 0.16 * S);
    chassisPivot.add(toolLocker);

    // 11. Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.42 * S, L.cupolaZ], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZOffsets = [0.34 * S, 0, -0.34 * S];
    let seatIdx = 1;
    for (const sgn of [1, -1]) {
        for (const zSeat of seatZOffsets) {
            addSocket(`passenger_seat_${seatIdx++}`, chassisPivot, [sgn * 0.38 * S, L.deckY + 0.48 * S, zSeat], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], {
                accepts: ['character_rider']
            });
        }
    }

    addAutoCollider(chassisPivot, { name: 'col_railcar_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (turretRes) {
        addAutoCollider(turretRes.turretYaw, { name: 'col_railcar_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.bogieZ * 2).toFixed(4))
        }
    });
}
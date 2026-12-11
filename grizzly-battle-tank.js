// Asset: grizzly_battle_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Align: bottom-only
// Features: Sloped MBT hull, buildTrackAssembly, articulated turret/pitch/recoil, optional ERA kit

export const meta = {
    id: 'grizzly_battle_tank',
    name: 'Grizzly Battle Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotatable_turret', 'articulated_cannon', 'tracked_mobility'],
    sceneTags: ['tank', 'battle_tank', 'military', 'armored', 'tracked', 'grizzly'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.5, min: 4.0, max: 5.0, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        turretYawDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Grizzly',
            values: { colorway: 'allied_olive', accentColor: '', hullLength: 4.5, hasReactiveArmor: true, turretYawDeg: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Tank',
            values: { colorway: 'desert_sand', accentColor: '', hullLength: 4.0, hasReactiveArmor: false, turretYawDeg: 0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Siege Grizzly',
            values: { colorway: 'allied_olive', accentColor: '', hullLength: 5.0, hasReactiveArmor: true, turretYawDeg: 15, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_camo', accentColor: '#00E5FF', hullLength: 4.5, hasReactiveArmor: true, turretYawDeg: -15, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Desert Striker',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', hullLength: 4.75, hasReactiveArmor: false, turretYawDeg: 30, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['allied_ifv_transport', 'military_radar_truck', 'field_command_bunker', 'armored_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, buildTrackAssembly,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'desert_sand', 'arctic_camo'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 5.0, 4.5);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const turretYawDeg = clamp(options.turretYawDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReactiveArmor, turretYawDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_olive: { armor: '#4E6044', trim: '#2E372A', steel: '#5B646E', canvas: '#6E6248', light: '#FFBE42', emblem: '#F2E8CF' },
        desert_sand: { armor: '#C7A97B', trim: '#7A6345', steel: '#5A554E', canvas: '#8A7356', light: '#FF9E2C', emblem: '#2E261C' },
        arctic_camo: { armor: '#DCE4EC', trim: '#4A5766', steel: '#697785', canvas: '#556270', light: '#00E5FF', emblem: '#1F2933' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 1.66 * S,
        hullHalfW: 0.83 * S,
        hullBotY: 0.36 * S,
        hullDeckY: 1.20 * S,
        trackX: 1.10 * S,
        beltW: 0.48 * S,
        beltThick: 0.064 * S,
        rRoadWheel: 0.31 * S,
        rSprocket: 0.33 * S,
        rIdler: 0.32 * S,
        trackCenterY: 0.40 * S,
        trackZFront: hullLength * 0.41 * S,
        trackZRear: -hullLength * 0.41 * S,
        fenderY: 0.94 * S,
        turretBaseY: 1.20 * S,
        turretZ: -0.10 * S,
        turretW: 1.84 * S,
        turretL: 2.26 * S,
        turretH: 0.66 * S,
        barrelLen: 2.80 * S,
        rBarrel: 0.088 * S,
        recoilStroke: 0.26 * S,
        hasReactiveArmor
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armor, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matCanvas = makeMat('mat_tank_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_optics', 'glass_clear', {
        color: '#63C5DA', roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const decalEmblem = makeCanvasDecal('decal_grizzly_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.emblem;
        ctx.fillStyle = pal.emblem;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.64);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.84, h * 0.64);
        ctx.stroke();
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.46);
        ctx.lineTo(w * 0.72, h * 0.72);
        ctx.stroke();
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('07', w * 0.50, h * 0.92, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04 });

    const decalStencil = makeCanvasDecal('decal_engine_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.emblem;
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.09);
        ctx.fillRect(w * 0.08, h * 0.73, w * 0.84, h * 0.09);
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GRIZZLY-M1', w * 0.50, h * 0.60, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.66, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armor);
        if (matByName.mat_tank_canvas) matByName.mat_tank_canvas.color.set(p.canvas);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Main sloped armored hull extruded along X (u -> +Z, v -> +Y)
    const hullProfile = [
        [-L.hullHalfL + 0.14 * S, L.hullBotY],
        [L.hullHalfL - 0.52 * S, L.hullBotY],
        [L.hullHalfL, L.hullBotY + 0.34 * S],
        [L.hullHalfL - 0.78 * S, L.hullDeckY],
        [-L.hullHalfL + 0.16 * S, L.hullDeckY],
        [-L.hullHalfL, L.hullDeckY - 0.16 * S],
        [-L.hullHalfL, L.hullBotY + 0.18 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.045 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front glacis armored driver hood & periscope cluster
    const driverHood = makeMesh('driver_hatch_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.14 * S, 0.52 * S, 0.025 * S, 2, 2.4)), matTrim);
    driverHood.position.set(0, L.hullDeckY + 0.04 * S, L.hullHalfL - 1.12 * S);
    const driverLens = makeMesh('driver_periscope_lens', makeRoundedBox(0.32 * S, 0.055 * S, 0.08 * S, 0.010 * S, 1, 2.4), matGlass, false);
    driverLens.position.set(0, L.hullDeckY + 0.065 * S, L.hullHalfL - 0.87 * S);
    chassisPivot.add(driverHood, driverLens);

    // Rear engine deck radiator grilles & armored exhaust mufflers (back_34 + top_down detail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckGrille = makeMesh(`engine_grille_${tag}`, makeRecessedPanel(0.56 * S, 0.06 * S, 0.84 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        deckGrille.position.set(sgn * 0.42 * S, L.hullDeckY + 0.024 * S, -L.hullHalfL + 0.72 * S);
        chassisPivot.add(deckGrille);

        const exhaustGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.105 * S, 0.48 * S], [0.082 * S, 0.52 * S], [0, 0.52 * S]
        ], 10);
        exhaustGeo.rotateZ(-sgn * Math.PI * 0.5);
        const muffler = makeMesh(`rear_exhaust_${tag}`, exhaustGeo, matSteel);
        muffler.position.set(sgn * 0.24 * S, L.hullDeckY - 0.24 * S, -L.hullHalfL - 0.04 * S);
        chassisPivot.add(muffler);
        exhaustGeo.dispose();

        // External auxiliary fuel drums mounted on rear transom
        const drumGeo = makeLatheProfile([
            [0, -0.24 * S], [0.155 * S, -0.24 * S], [0.165 * S, -0.20 * S],
            [0.165 * S, 0.20 * S], [0.155 * S, 0.24 * S], [0, 0.24 * S]
        ], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        const drum = makeMesh(`aux_fuel_drum_${tag}`, drumGeo, matTrim);
        drum.position.set(sgn * 0.52 * S, L.hullDeckY - 0.06 * S, -L.hullHalfL - 0.14 * S);
        chassisPivot.add(drum);
        drumGeo.dispose();

        makeStrutBetween(`fuel_drum_bracket_${tag}`, [sgn * 0.52 * S, L.hullDeckY - 0.10 * S, -L.hullHalfL + 0.06 * S], [sgn * 0.52 * S, L.hullDeckY - 0.06 * S, -L.hullHalfL - 0.14 * S], 0.032 * S, matSteel, { parent: chassisPivot });

        // Front headlights + protective cages + tow shackles + rear taillights
        const hlCage = makeMesh(`headlight_cage_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.12 * S, 0.022 * S, 0.055 * S, 0.008 * S), matTrim);
        hlCage.position.set(sgn * 0.98 * S, L.fenderY + 0.12 * S, L.hullHalfL - 0.26 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.095 * S, 0.035 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
        hlLens.position.set(sgn * 0.98 * S, L.fenderY + 0.12 * S, L.hullHalfL - 0.19 * S);

        const towFront = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.10 * S, 0.11 * S, 0.18 * S, 0.018 * S, 1, 2.4), matSteel);
        towFront.position.set(sgn * 0.58 * S, L.hullBotY + 0.28 * S, L.hullHalfL + 0.02 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.98 * S, L.fenderY + 0.06 * S, -L.hullHalfL + 0.08 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.062 * S, 0.026 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.98 * S, L.fenderY + 0.06 * S, -L.hullHalfL + 0.045 * S);

        chassisPivot.add(hlCage, hlLens, towFront, tlBezel, tlLens);
    }

    // Track assemblies, armored fenders, side skirts & road wheels
    const wheelHubGeo = makeLatheProfile([
        [0, -L.beltW * 0.36], [L.rRoadWheel * 0.72, -L.beltW * 0.36], [L.rRoadWheel * 0.76, -L.beltW * 0.28],
        [L.rRoadWheel * 0.76, L.beltW * 0.28], [L.rRoadWheel * 0.72, L.beltW * 0.36],
        [L.rRoadWheel * 0.28, L.beltW * 0.42], [0, L.beltW * 0.42]
    ], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const wheelTireGeo = makeLatheProfile([
        [0, -L.beltW * 0.34], [L.rRoadWheel, -L.beltW * 0.34], [L.rRoadWheel, L.beltW * 0.34], [0, L.beltW * 0.34]
    ], 14);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    const trackMeshes = [];
    const wheelZList = [
        { tag: 'fl', z: L.trackZFront, r: L.rIdler, isMain: true },
        { tag: 'm1', z: L.trackZFront * 0.42, r: L.rRoadWheel, isMain: false },
        { tag: 'm2', z: 0, r: L.rRoadWheel, isMain: false },
        { tag: 'm3', z: L.trackZRear * 0.42, r: L.rRoadWheel, isMain: false },
        { tag: 'rl', z: L.trackZRear, r: L.rSprocket, isMain: true }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGroup = markNamedPart(buildTrackAssembly(
            `track_${side}`, chassisPivot, L.trackZFront, L.trackZRear, L.trackCenterY,
            L.rRoadWheel, L.beltW, L.beltThick, 12, matTrim, matRubber
        ));
        trackGroup.position.x = sgn * L.trackX;
        trackMeshes.push(trackGroup);

        // Overhanging armored track fender
        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.14 * S, 0.11 * S, L.hullLen * 0.94, 0.022 * S, 2, 2.4)), matArmor);
        fender.position.set(sgn * (L.trackX + 0.02 * S), L.fenderY, 0);
        const frontMudflap = makeMesh(`front_mudflap_${side}`, makeRoundedBox(L.beltW + 0.08 * S, 0.24 * S, 0.045 * S, 0.010 * S, 1, 2.4), matRubber);
        frontMudflap.position.set(sgn * (L.trackX + 0.02 * S), L.fenderY - 0.14 * S, L.hullHalfL - 0.12 * S);
        frontMudflap.rotation.x = -0.28;
        chassisPivot.add(fender, frontMudflap);

        // Armored side skirt (plus optional modular ERA blocks)
        const skirt = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.34 * S, L.hullLen * 0.86, 0.016 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.065 * S), L.fenderY - 0.20 * S, 0);
        chassisPivot.add(skirt);

        if (L.hasReactiveArmor) {
            const eraCount = 4;
            const eraSpan = L.hullLen * 0.72;
            const eraLen = (eraSpan / eraCount) - 0.05 * S;
            for (let i = 0; i < eraCount; i++) {
                const ez = -eraSpan * 0.5 + (i + 0.5) * (eraSpan / eraCount);
                const eraBlock = makeMesh(`era_skirt_${side}_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, eraLen, 0.014 * S, 1, 2.4)), matArmor);
                eraBlock.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.125 * S), L.fenderY - 0.18 * S, ez);
                chassisPivot.add(eraBlock);
            }
        }

        // Road wheels, front idler & rear drive sprocket with torsion bar suspension struts
        for (const wInfo of wheelZList) {
            const baseTag = wInfo.tag === 'fl' ? `f${side}` : (wInfo.tag === 'rl' ? `r${side}` : `${wInfo.tag}${side}`);
            const pivotName = `wheel_${baseTag}_pivot`;
            const wPivot = mountPivotAtLocal(pivotName, chassisPivot, [sgn * L.trackX, L.trackCenterY, wInfo.z], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            if (wInfo.isMain) markNamedPart(wPivot);

            const tireMesh = makeMesh(`wheel_tire_${baseTag}`, wheelTireGeo, matWheelTire);
            const hubMesh = makeMesh(`wheel_hub_${baseTag}`, wheelHubGeo, matWheelHub);
            if (sgn < 0) hubMesh.rotation.y = Math.PI;
            wPivot.add(tireMesh, hubMesh);

            makeStrutBetween(
                `suspension_arm_${baseTag}`,
                [sgn * (L.hullHalfW - 0.08 * S), L.trackCenterY + 0.08 * S, wInfo.z],
                [sgn * (L.trackX - 0.04 * S), L.trackCenterY, wInfo.z],
                0.048 * S, matSteel, { parent: chassisPivot }
            );
        }
    }
    wheelHubGeo.dispose();
    wheelTireGeo.dispose();

    // Optional front glacis ERA bricks
    if (L.hasReactiveArmor) {
        for (const sgn of [-1, 1]) {
            const glacisEra = makeMesh(`era_glacis_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.085 * S, 0.40 * S, 0.014 * S, 1, 2.4)), matTrim);
            glacisEra.position.set(sgn * 0.42 * S, L.hullBotY + 0.62 * S, L.hullHalfL - 0.34 * S);
            glacisEra.rotation.x = 0.56;
            chassisPivot.add(glacisEra);
        }
    }

    // Articulated Turret Hierarchy (Zeroed Rest Pose + Offset Sink for turretYawDeg)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const turretOffset = makeOffsetGroup(turretPivot, 'turret_yaw_offset', {
        rot: [0, THREE.MathUtils.degToRad(turretYawDeg), 0]
    });

    const ringGeo = makeLatheProfile([
        [0, -0.05 * S], [0.84 * S, -0.05 * S], [0.86 * S, 0.05 * S], [0, 0.05 * S]
    ], 18);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matSteel);
    turretOffset.add(turretRing);
    ringGeo.dispose();

    // Sloped MBT turret main armor body (side profile extruded along X)
    const turretProfile = [
        [-L.turretL * 0.50, 0.04 * S],
        [L.turretL * 0.46, 0.04 * S],
        [L.turretL * 0.52, L.turretH * 0.46],
        [L.turretL * 0.24, L.turretH],
        [-L.turretL * 0.44, L.turretH * 0.94],
        [-L.turretL * 0.52, L.turretH * 0.36]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretProfile, L.turretW * 0.86, 0.055 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const turretArmor = markNamedPart(makeMesh('turret_main_armor', turretGeo, matArmor));
    turretOffset.add(turretArmor);
    turretGeo.dispose();

    // Angled composite turret cheek armor plates & optional cheek ERA + smoke dischargers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.turretH * 0.78, 1.18 * S, 0.032 * S, 2, 2.4)), matArmor);
        cheek.position.set(sgn * (L.turretW * 0.46), L.turretH * 0.48, 0.16 * S);
        cheek.rotation.y = sgn * 0.18;
        turretOffset.add(cheek);

        mountSurfaceDecal(`decal_turret_${tag}`, cheek, decalEmblem, [0.42 * S, 0.42 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: turretOffset
        });

        if (L.hasReactiveArmor) {
            const cheekEra = makeMesh(`turret_cheek_era_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.56 * S, 0.015 * S, 1, 2.4)), matTrim);
            cheekEra.position.set(sgn * (L.turretW * 0.55), L.turretH * 0.48, 0.46 * S);
            cheekEra.rotation.y = sgn * 0.24;
            turretOffset.add(cheekEra);

            const smokeGeo = makeLatheProfile([
                [0, 0], [0.038 * S, 0], [0.042 * S, 0.22 * S], [0, 0.22 * S]
            ], 8);
            smokeGeo.rotateX(Math.PI * 0.5);
            for (let t = 0; t < 3; t++) {
                const tube = makeMesh(`smoke_tube_${tag}_${t + 1}`, smokeGeo, matSteel);
                tube.position.set(sgn * (L.turretW * 0.52 + t * 0.035 * S), L.turretH * 0.72 + t * 0.03 * S, 0.62 * S - t * 0.08 * S);
                tube.rotation.set(-0.42, sgn * 0.28, 0);
                turretOffset.add(tube);
            }
            smokeGeo.dispose();
        }
    }

    // Rear turret bustle ammo blowout panels & stowage basket (top_down & back_34 polish)
    for (const sgn of [-1, 1]) {
        const panel = makeMesh(`blowout_panel_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.54 * S, 0.05 * S, 0.58 * S, 0.028 * S, 0.025 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        panel.position.set(sgn * 0.34 * S, L.turretH * 0.96, -L.turretL * 0.22);
        turretOffset.add(panel);
    }

    const bustleZ = -L.turretL * 0.64;
    const bustleFloor = makeMesh('turret_bustle_rack', makeRoundedBox(1.38 * S, 0.05 * S, 0.44 * S, 0.012 * S, 1, 2.4), matSteel);
    bustleFloor.position.set(0, L.turretH * 0.36, bustleZ);
    turretOffset.add(bustleFloor);
    makeStrutBetween('bustle_rail_top', [-0.66 * S, L.turretH * 0.74, bustleZ - 0.18 * S], [0.66 * S, L.turretH * 0.74, bustleZ - 0.18 * S], 0.022 * S, matSteel, { parent: turretOffset });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bustle_post_${tag}`, [sgn * 0.66 * S, L.turretH * 0.36, bustleZ - 0.18 * S], [sgn * 0.66 * S, L.turretH * 0.74, bustleZ - 0.18 * S], 0.022 * S, matSteel, { parent: turretOffset });
        makeStrutBetween(`bustle_side_${tag}`, [sgn * 0.66 * S, L.turretH * 0.74, -L.turretL * 0.42], [sgn * 0.66 * S, L.turretH * 0.74, bustleZ - 0.18 * S], 0.022 * S, matSteel, { parent: turretOffset });
    }

    // Asymmetric Focal Accent 1: Commander Cupola (+X left rear) + Hinged Hatch + Pintle MG
    const cupolaX = 0.42 * S;
    const cupolaZ = -0.18 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.15 * S], [0.29 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    const cupolaMesh = markNamedPart(makeMesh('commander_cupola', cupolaGeo, matTrim));
    cupolaMesh.position.set(cupolaX, L.turretH * 0.94, cupolaZ);
    turretOffset.add(cupolaMesh);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretOffset, [cupolaX, L.turretH * 0.94 + 0.16 * S, cupolaZ - 0.28 * S], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.26 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchGeo, matArmor);
    hatchLid.position.set(0, 0, 0.28 * S);
    hatchPivot.add(hatchLid);
    hatchGeo.dispose();

    const mgMountY = L.turretH * 0.94 + 0.24 * S;
    const mgBody = makeMesh('pintle_mg_body', makeRoundedBox(0.11 * S, 0.13 * S, 0.46 * S, 0.016 * S, 1, 2.4), matSteel);
    mgBody.position.set(cupolaX + 0.18 * S, mgMountY + 0.08 * S, cupolaZ + 0.22 * S);
    const mgBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.48 * S], [0, 0.48 * S]], 8);
    mgBarrelGeo.rotateX(Math.PI * 0.5);
    const mgBarrel = makeMesh('pintle_mg_barrel', mgBarrelGeo, matSteel);
    mgBarrel.position.set(cupolaX + 0.18 * S, mgMountY + 0.10 * S, cupolaZ + 0.42 * S);
    makeStrutBetween('pintle_post', [cupolaX + 0.18 * S, L.turretH * 0.94 + 0.12 * S, cupolaZ + 0.22 * S], [cupolaX + 0.18 * S, mgMountY + 0.06 * S, cupolaZ + 0.22 * S], 0.024 * S, matBrass, { parent: turretOffset });
    turretOffset.add(mgBody, mgBarrel);
    mgBarrelGeo.dispose();

    // Asymmetric Focal Accent 2: Gunner Thermal Sight (-X front), Whip Antenna & Rolled Camo Tarp (-X rear)
    const sightBox = makeMesh('gunner_thermal_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matTrim);
    sightBox.position.set(-0.44 * S, L.turretH * 0.98 + 0.06 * S, 0.34 * S);
    const sightGlass = makeMesh('gunner_sight_lens', makeRoundedBox(0.24 * S, 0.12 * S, 0.05 * S, 0.010 * S, 1, 2.4), matGlass, false);
    sightGlass.position.set(-0.44 * S, L.turretH * 0.98 + 0.06 * S, 0.51 * S);
    turretOffset.add(sightBox, sightGlass);

    const antBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.036 * S, 0.16 * S], [0, 0.16 * S]], 8);
    const antBase = makeMesh('radio_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(-0.56 * S, L.turretH * 0.94, -L.turretL * 0.36);
    const antWhipGeo = makeTaperedTube([
        [-0.56 * S, L.turretH * 0.94 + 0.14 * S, -L.turretL * 0.36],
        [-0.60 * S, L.turretH * 0.94 + 0.84 * S, -L.turretL * 0.44],
        [-0.66 * S, L.turretH * 0.94 + 1.48 * S, -L.turretL * 0.56]
    ], [0.014 * S, 0.009 * S, 0.005 * S], 10, 6);
    const antWhip = makeMesh('radio_antenna_whip', antWhipGeo, matSteel);
    turretOffset.add(antBase, antWhip);
    antBaseGeo.dispose();
    antWhipGeo.dispose();

    const tarpGeo = makeLatheProfile([
        [0, -0.44 * S], [0.135 * S, -0.44 * S], [0.148 * S, -0.34 * S],
        [0.148 * S, 0.34 * S], [0.135 * S, 0.44 * S], [0, 0.44 * S]
    ], 12);
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_camo_tarp', tarpGeo, matCanvas);
    tarpRoll.position.set(-0.14 * S, L.turretH * 0.54, bustleZ);
    turretOffset.add(tarpRoll);
    tarpGeo.dispose();

    // Main Cannon Pitch & Prismatic Recoil Hierarchy
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretOffset, [0, L.turretH * 0.50, L.turretL * 0.44], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-24, 8] }
    }));
    const mantlet = markNamedPart(makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.38 * S, 0.42 * S, 0.036 * S, 2, 2.4)), matTrim));
    mantlet.position.set(0, 0, 0.08 * S);
    const coaxGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.34 * S], [0, 0.34 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coaxial_mg_barrel', coaxGeo, matSteel);
    coaxBarrel.position.set(0.22 * S, 0.02 * S, 0.24 * S);
    barrelPitchPivot.add(mantlet, coaxBarrel);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.22 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.38, 0.54 * S],
        [L.rBarrel * 1.12, 0.58 * S],
        [L.rBarrel * 1.08, 1.18 * S],
        [L.rBarrel * 1.44, 1.24 * S],
        [L.rBarrel * 1.44, 1.66 * S],
        [L.rBarrel * 1.02, 1.72 * S],
        [L.rBarrel * 0.94, L.barrelLen - 0.34 * S],
        [L.rBarrel * 1.32, L.barrelLen - 0.30 * S],
        [L.rBarrel * 1.32, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.16 * S);
    recoilPivot.add(muzzleBrake);

    mountSurfaceDecal('decal_rear_stencil', hullMesh, decalStencil, [0.76 * S, 0.32 * S], {
        face: '+y', offsetUV: [0, 0.85 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullDeckY - 0.22 * S, L.hullHalfL - 1.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretOffset, [cupolaX + 0.18 * S, mgMountY + 0.14 * S, cupolaZ + 0.22 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('commander_hatch', turretOffset, [cupolaX, L.turretH * 0.94 + 0.16 * S, cupolaZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider([hullMesh, ...trackMeshes], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretArmor, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([barrelMesh, muzzleBrake], { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackZFront - L.trackZRear).toFixed(4))
        }
    });
}
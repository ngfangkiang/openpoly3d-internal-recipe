// Asset: wheeled_hwacha_rocket_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Joseon-inspired two-wheeled hwacha multiple rocket launcher cart with elevating honeycomb rack,
// spoked iron-rimmed siege wheels, rear powder supply chest, optional armored mantlet & war banner.

export const meta = {
    id: 'wheeled_hwacha_rocket_cart',
    name: 'Wheeled Hwacha Rocket Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'elevating_launcher', 'openable_lid'],
    sceneTags: ['siege', 'artillery', 'hwacha', 'rocket_cart', 'historical', 'wheeled_vehicle'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'joseon_crimson', options: ['joseon_crimson', 'imperial_ebony', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackRows: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        elevationRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Joseon War Cart',
            values: { colorway: 'joseon_crimson', accentColor: '', rackRows: 6, hasMantletShield: true, elevationRatio: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Cart',
            values: { colorway: 'weathered_oak', accentColor: '', rackRows: 4, hasMantletShield: false, elevationRatio: 0.15, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Siege Battery',
            values: { colorway: 'imperial_ebony', accentColor: '', rackRows: 8, hasMantletShield: true, elevationRatio: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Salvo Ignited',
            values: { colorway: 'joseon_crimson', accentColor: '#FF9E2C', rackRows: 6, hasMantletShield: true, elevationRatio: 0.6, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Heavy Rack',
            values: { colorway: 'weathered_oak', accentColor: '#FF5722', rackRows: 8, hasMantletShield: false, elevationRatio: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_powder_keg_pallet', 'joseon_fortress_watchtower', 'singijeon_fire_arrow_bundle', 'heavy_battering_ram_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['joseon_crimson', 'imperial_ebony', 'weathered_oak'], 'joseon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackRows = clampInt(options.rackRows, 4, 8, 6);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const elevationRatio = clamp(options.elevationRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackRows, hasMantletShield, elevationRatio, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        joseon_crimson: {
            wood: '#8C3B2B', woodDark: '#5B3420', wheelWood: '#9C6B3F',
            iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B',
            paper: '#EFE4CE', fletch: '#D94B3D', ember: '#FF8C24'
        },
        imperial_ebony: {
            wood: '#3E3836', woodDark: '#262222', wheelWood: '#6E4726',
            iron: '#2E343D', brass: '#E0B254', cloth: '#2F6FD6',
            paper: '#EAE2D2', fletch: '#E0B254', ember: '#FF9E2C'
        },
        weathered_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', wheelWood: '#875B34',
            iron: '#454C56', brass: '#C49545', cloth: '#3B8C5A',
            paper: '#E6D8BE', fletch: '#C93B4B', ember: '#FF7028'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.joseon_crimson;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rackCols = 6;
    const rowPitch = 0.095 * S;
    const colPitch = 0.102 * S;
    const rackInnerW = rackCols * colPitch + 0.08 * S;
    const rackInnerH = rackRows * rowPitch + 0.08 * S;
    const rackOuterW = rackInnerW + 0.11 * S;
    const rackOuterH = rackInnerH + 0.11 * S;
    const rackDepth = 0.56 * S;
    const elevDeg = 8 + elevationRatio * 32;
    const elevRad = THREE.MathUtils.degToRad(elevDeg);

    const L = strictLayout({
        S,
        rWheel: 0.56 * S,
        tireW: 0.11 * S,
        rHub: 0.115 * S,
        rAxle: 0.042 * S,
        trackHalfW: 0.72 * S,
        axleZ: 0.22 * S,
        bedHalfW: 0.54 * S,
        bedFrontZ: 0.92 * S,
        bedRearZ: -0.96 * S,
        handleTipZ: -1.68 * S,
        deckY: 0.62 * S,
        deckThick: 0.065 * S,
        kickstandZ: -0.82 * S,
        trunnionY: 1.18 * S,
        trunnionZ: 0.22 * S,
        rackCols,
        rackRows,
        rowPitch,
        colPitch,
        rackInnerW,
        rackInnerH,
        rackOuterW,
        rackOuterH,
        rackDepth,
        elevRad,
        chestZ: -0.54 * S,
        chestW: 0.72 * S,
        chestH: 0.34 * S,
        chestD: 0.42 * S
    });

    const matWood = makeMat('mat_hwacha_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood', aoMode: 'warm' });
    const matWoodDark = makeMat('mat_hwacha_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matIron = makeMat('mat_hwacha_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_hwacha_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_hwacha_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_hwacha_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matPaper = makeMat('mat_hwacha_paper', 'primary_surface', { color: pal.paper, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matFletch = makeMat('mat_hwacha_fletch', 'cloth_accent', { color: pal.fletch, roughness: 0.72, metalness: 0.02 });
    const matWheelWood = makeMat('mat_hwacha_wheel_wood', 'wood_natural', { color: pal.wheelWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_hwacha_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_hwacha_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_hwacha_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_hwacha_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, w - 80, h - 80);
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 124px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('火車', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });

    const shieldDecalMat = makeCanvasDecal('decal_hwacha_shield', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 16;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(ang) * 70, h * 0.5 + Math.sin(ang) * 70);
            ctx.lineTo(w * 0.5 + Math.cos(ang + 0.18) * 150, h * 0.5 + Math.sin(ang + 0.18) * 150);
            ctx.lineTo(w * 0.5 + Math.cos(ang - 0.18) * 150, h * 0.5 + Math.sin(ang - 0.18) * 150);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 76, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('神機', w * 0.5, h * 0.52, 130);
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.joseon_crimson;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_hwacha_wood) matByName.mat_hwacha_wood.color.set(p.wood);
        if (matByName.mat_hwacha_wood_dark) matByName.mat_hwacha_wood_dark.color.set(p.woodDark);
        if (matByName.mat_hwacha_wheel_wood) matByName.mat_hwacha_wheel_wood.color.set(p.wheelWood);
        if (matByName.mat_hwacha_iron) matByName.mat_hwacha_iron.color.set(p.iron);
        if (matByName.mat_hwacha_wheel_iron) matByName.mat_hwacha_wheel_iron.color.set(p.iron);
        if (matByName.mat_hwacha_brass) matByName.mat_hwacha_brass.color.set(p.brass);
        if (matByName.mat_hwacha_wheel_brass) matByName.mat_hwacha_wheel_brass.color.set(p.brass);
        if (matByName.mat_hwacha_cloth) matByName.mat_hwacha_cloth.color.set(p.cloth);
        if (matByName.mat_hwacha_fletch) matByName.mat_hwacha_fletch.color.set(p.fletch);
        if (matByName.mat_hwacha_ember) {
            matByName.mat_hwacha_ember.color.set(ex);
            setDayEmissive(matByName.mat_hwacha_ember, ex, 0.35);
            setNightEmissive(matByName.mat_hwacha_ember, ex, 1.65);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-6, 6] }
    }));

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, (L.bedFrontZ - L.bedRearZ) + 0.08 * S, 0.016 * S, 2, 2.5));
    const railMidZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, railGeo, matWoodDark);
        rail.position.set(sgn * L.bedHalfW, L.deckY, railMidZ);
        chassisPivot.add(rail);

        // Swept rear push handles with leather grips & brass end caps
        const shaftPts = [
            [sgn * L.bedHalfW, L.deckY, L.bedRearZ + 0.05 * S],
            [sgn * (L.bedHalfW - 0.04 * S), L.deckY + 0.08 * S, L.bedRearZ - 0.32 * S],
            [sgn * (L.bedHalfW - 0.09 * S), L.deckY + 0.22 * S, L.handleTipZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.042 * S, 0.036 * S, 0.030 * S], 10, 8, { profile: 'round', capEnds: true });
        chassisPivot.add(makeMesh(`push_shaft_${tag}`, shaftGeo, matWoodDark));
        shaftGeo.dispose();

        const gripPts = [
            [sgn * (L.bedHalfW - 0.068 * S), L.deckY + 0.155 * S, L.bedRearZ - 0.48 * S],
            [sgn * (L.bedHalfW - 0.086 * S), L.deckY + 0.212 * S, L.handleTipZ + 0.03 * S]
        ];
        const gripGeo = makeTaperedTube(gripPts, [0.036 * S, 0.035 * S], 6, 8, { profile: 'round', capEnds: true });
        chassisPivot.add(makeMesh(`handle_grip_${tag}`, gripGeo, matLeather));
        gripGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.036 * S, 0.035 * S], [0.022 * S, 0.055 * S], [0, 0.055 * S]], 8);
        capGeo.rotateX(-Math.PI * 0.5);
        const cap = makeMesh(`handle_cap_${tag}`, capGeo, matBrass);
        cap.position.set(sgn * (L.bedHalfW - 0.09 * S), L.deckY + 0.22 * S, L.handleTipZ - 0.01 * S);
        chassisPivot.add(cap);
        capGeo.dispose();
    }
    railGeo.dispose();

    // Transverse crossbeams & timber deck planks
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedHalfW * 2 + 0.14 * S, 0.088 * S, 0.10 * S, 0.014 * S, 2, 2.5));
    const beamZs = [L.bedFrontZ - 0.06 * S, L.axleZ, -0.26 * S, L.bedRearZ + 0.06 * S];
    for (const [idx, bz] of beamZs.entries()) {
        const beam = makeMesh(`crossbeam_${idx + 1}`, beamGeo, matWood);
        beam.position.set(0, L.deckY - 0.012 * S, bz);
        chassisPivot.add(beam);
    }
    beamGeo.dispose();

    const plankCount = 5;
    const plankW = (L.bedHalfW * 1.82) / plankCount - 0.012 * S;
    const plankGeo = makeRoundedBox(plankW, 0.038 * S, (L.bedFrontZ - L.bedRearZ) - 0.12 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * (plankW + 0.012 * S) + i * (plankW + 0.012 * S);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY + 0.036 * S, railMidZ);
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Axle bolster, forged axle shaft & iron U-clamps
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedHalfW * 2.15, 0.11 * S, 0.16 * S, 0.016 * S, 2, 2.5));
    const bolster = makeMesh('axle_bolster', bolsterGeo, matWoodDark);
    bolster.position.set(0, L.rWheel + 0.035 * S, L.axleZ);
    chassisPivot.add(bolster);
    bolsterGeo.dispose();

    makeStrutBetween('axle_shaft', [-L.trackHalfW - 0.11 * S, L.rWheel, L.axleZ], [L.trackHalfW + 0.11 * S, L.rWheel, L.axleZ], L.rAxle, matIron, { parent: chassisPivot, radialSeg: 10 });

    const clampGeo = makeRoundedBox(0.065 * S, 0.145 * S, 0.185 * S, 0.010 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clampMesh = makeMesh(`axle_clamp_${tag}`, clampGeo, matIron);
        clampMesh.position.set(sgn * (L.bedHalfW - 0.02 * S), L.rWheel + 0.04 * S, L.axleZ);
        chassisPivot.add(clampMesh);
    }
    clampGeo.dispose();

    // ---- 2. Rear Stabilizer Kickstand (Grounded at y = 0) ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0, L.deckY - 0.04 * S, L.kickstandZ], {
        role: 'stabilizer_leg', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const legDropY = -(L.deckY - 0.04 * S) + 0.024 * S;
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.14 * S, 0.010 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`kickstand_leg_${tag}`, [sgn * 0.36 * S, 0.02 * S, 0], [sgn * 0.40 * S, legDropY, -0.06 * S], [0.034 * S, 0.028 * S], matWoodDark, { parent: kickstandPivot, embed: 0.02 * S });
        const foot = makeMesh(`kickstand_foot_${tag}`, footPadGeo, matIron);
        foot.position.set(sgn * 0.40 * S, legDropY, -0.06 * S);
        kickstandPivot.add(foot);
    }
    footPadGeo.dispose();
    makeStrutBetween('kickstand_brace', [-0.39 * S, legDropY * 0.52, -0.03 * S], [0.39 * S, legDropY * 0.52, -0.03 * S], 0.024 * S, matWood, { parent: kickstandPivot, embed: 0.02 * S });

    // ---- 3. Twin Spoked Siege Wheels (Radial X AO) ----
    const rRimOut = L.rWheel;
    const rTireIn = L.rWheel - 0.026 * S;
    const rFelloeIn = L.rWheel - 0.095 * S;
    const halfTireW = L.tireW * 0.5;
    const halfFelloeW = L.tireW * 0.44;

    const tireRingGeo = makeLatheProfile([
        [rTireIn, -halfTireW], [rRimOut, -halfTireW * 0.92], [rRimOut, halfTireW * 0.92],
        [rTireIn, halfTireW], [rTireIn, -halfTireW]
    ], 24);
    tireRingGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeIn, -halfFelloeW], [rTireIn + 0.004 * S, -halfFelloeW],
        [rTireIn + 0.004 * S, halfFelloeW], [rFelloeIn, halfFelloeW], [rFelloeIn, -halfFelloeW]
    ], 24);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.105 * S], [0.088 * S, -0.105 * S], [L.rHub, -0.055 * S],
        [L.rHub, 0.055 * S], [0.088 * S, 0.105 * S], [0, 0.105 * S]
    ], 16);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubBandGeo = makeLatheProfile([
        [0.094 * S, -0.016 * S], [0.106 * S, -0.016 * S],
        [0.106 * S, 0.016 * S], [0.094 * S, 0.016 * S], [0.094 * S, -0.016 * S]
    ], 16);
    hubBandGeo.rotateZ(Math.PI * 0.5);

    const linchGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.11 * S, 6);
    const rivetGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.018 * S, 6);
    const spokeCount = 10;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_tire_${side}`, tireRingGeo, matWheelIron));
        wPivot.add(makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood));
        wPivot.add(makeMesh(`wheel_hub_${side}`, hubGeo, matWheelWood));

        for (const bx of [-0.072 * S, 0.072 * S]) {
            const band = makeMesh(`wheel_hub_band_${side}_${bx > 0 ? 'o' : 'i'}`, hubBandGeo, matWheelBrass);
            band.position.x = bx;
            wPivot.add(band);
        }

        const linch = makeMesh(`wheel_linchpin_${side}`, linchGeo, matWheelBrass);
        linch.position.set(sgn * 0.125 * S, 0, 0);
        wPivot.add(linch);

        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const cy = Math.cos(ang);
            const sz = Math.sin(ang);
            makeStrutBetween(
                `wheel_spoke_${side}_${i + 1}`,
                [0, cy * (L.rHub * 0.72), sz * (L.rHub * 0.72)],
                [0, cy * (rFelloeIn + 0.02 * S), sz * (rFelloeIn + 0.02 * S)],
                [0.024 * S, 0.019 * S],
                matWheelWood,
                { parent: wPivot, radialSeg: 6 }
            );
            if (i % 2 === 0) {
                const riv = makeMesh(`wheel_rivet_${side}_${i + 1}`, rivetGeo, matWheelBrass);
                riv.position.set(0, cy * (rRimOut + 0.004 * S), sz * (rRimOut + 0.004 * S));
                riv.rotation.x = ang;
                wPivot.add(riv);
            }
        }
    }
    tireRingGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubBandGeo.dispose();
    linchGeo.dispose();
    rivetGeo.dispose();

    // ---- 4. Trunnion Cheek Uprights & Elevation Arc ----
    const postH = L.trunnionY - L.deckY + 0.04 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, postH, 0.115 * S, 0.014 * S, 2, 2.5));
    const capArcGeo = makeLatheProfile([[0.036 * S, -0.048 * S], [0.062 * S, -0.048 * S], [0.062 * S, 0.048 * S], [0.036 * S, 0.048 * S], [0.036 * S, -0.048 * S]], 12);
    capArcGeo.rotateZ(Math.PI * 0.5);
    const quadArcGeo = new THREE.TorusGeometry(0.38 * S, 0.018 * S, 6, 16, Math.PI * 0.42);
    quadArcGeo.rotateY(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunX = sgn * (L.rackOuterW * 0.5 + 0.052 * S);
        const post = makeMesh(`trunnion_post_${tag}`, postGeo, matWoodDark);
        post.position.set(trunX, L.deckY + postH * 0.5 - 0.02 * S, L.trunnionZ);
        chassisPivot.add(post);

        const bearCap = makeMesh(`trunnion_bearing_${tag}`, capArcGeo, matIron);
        bearCap.position.set(trunX, L.trunnionY, L.trunnionZ);
        chassisPivot.add(bearCap);

        makeStrutBetween(`trunnion_brace_f_${tag}`, [trunX, L.deckY + 0.02 * S, L.trunnionZ + 0.34 * S], [trunX, L.trunnionY - 0.10 * S, L.trunnionZ + 0.02 * S], 0.028 * S, matWood, { parent: chassisPivot, embed: 0.025 * S });
        makeStrutBetween(`trunnion_brace_r_${tag}`, [trunX, L.deckY + 0.02 * S, L.trunnionZ - 0.34 * S], [trunX, L.trunnionY - 0.10 * S, L.trunnionZ - 0.02 * S], 0.028 * S, matWood, { parent: chassisPivot, embed: 0.025 * S });

        const quad = makeMesh(`elevation_quadrant_${tag}`, quadArcGeo, matBrass);
        quad.position.set(trunX - sgn * 0.035 * S, L.trunnionY - 0.04 * S, L.trunnionZ);
        quad.rotation.x = Math.PI * 0.68;
        chassisPivot.add(quad);
    }
    postGeo.dispose();
    capArcGeo.dispose();
    quadArcGeo.dispose();

    // ---- 5. Elevating Hwacha Honeycomb Launcher Rack ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'launcher_pitch', axes: ['x'], limitsDeg: { x: [-42, 12] }
    }));
    const launcherOffset = makeOffsetGroup(barrelPitchPivot, 'launcher_elev_offset', { rot: [-L.elevRad, 0, 0] });

    const rackBody = markNamedPart(makeMesh(
        'hwacha_launcher_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackOuterW, L.rackOuterH, L.rackDepth, 0.022 * S, 2, 2.5)),
        matWood
    ));
    launcherOffset.add(rackBody);

    // Front & rear recessed honeycomb launcher bays
    const frontBay = makeMesh('launcher_bay_front', makeRecessedPanel(L.rackInnerW + 0.04 * S, L.rackInnerH + 0.04 * S, 0.055 * S, 0.032 * S, 0.038 * S, 0.008 * S), matWoodDark);
    frontBay.position.set(0, 0, L.rackDepth * 0.5 - 0.012 * S);
    const rearBay = makeMesh('launcher_bay_rear', makeRecessedPanel(L.rackInnerW + 0.04 * S, L.rackInnerH + 0.04 * S, 0.055 * S, 0.032 * S, 0.038 * S, 0.008 * S), matWoodDark);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0, -L.rackDepth * 0.5 + 0.012 * S);
    launcherOffset.add(frontBay, rearBay);

    // Side trunnion pins & heavy iron reinforcing straps
    makeStrutBetween('launcher_trunnion_pin', [-L.rackOuterW * 0.5 - 0.11 * S, 0, 0], [L.rackOuterW * 0.5 + 0.11 * S, 0, 0], 0.032 * S, matIron, { parent: launcherOffset, radialSeg: 10 });

    const strapGeo = makeRoundedBox(L.rackOuterW + 0.024 * S, L.rackOuterH + 0.024 * S, 0.055 * S, 0.012 * S, 1, 2.6);
    for (const sz of [-L.rackDepth * 0.34, L.rackDepth * 0.34]) {
        const strap = makeMesh(`launcher_iron_strap_${sz > 0 ? 'f' : 'r'}`, strapGeo, matIron);
        strap.position.set(0, 0, sz);
        launcherOffset.add(strap);
    }
    strapGeo.dispose();

    // Brass corner bosses on launcher box
    const bossGeo = makeRoundedBox(0.058 * S, 0.058 * S, 0.058 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const boss = makeMesh(`launcher_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bossGeo, matBrass);
            boss.position.set(sx * (L.rackOuterW * 0.5 + 0.006 * S), sy * (L.rackOuterH * 0.5 + 0.006 * S), L.rackDepth * 0.5 - 0.02 * S);
            launcherOffset.add(boss);
        }
    }
    bossGeo.dispose();

    // Side crest decals on launcher box
    const crestSize = Math.min(L.rackOuterH * 0.58, L.rackDepth * 0.46);
    mountSurfaceDecal('decal_rack_l', rackBody, crestDecalMat, [crestSize, crestSize], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: launcherOffset });
    mountSurfaceDecal('decal_rack_r', rackBody, crestDecalMat, [crestSize, crestSize], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: launcherOffset });

    // Singijeon Fire-Arrow Rockets (grid of cols x rows)
    const rRocket = 0.018 * S;
    const rocketGeo = makeLatheProfile([
        [0, -0.44 * S],
        [0.010 * S, -0.44 * S],
        [0.010 * S, 0.24 * S],
        [rRocket * 1.15, 0.25 * S],
        [rRocket * 1.15, 0.43 * S],
        [0.012 * S, 0.44 * S],
        [0.017 * S, 0.47 * S],
        [0, 0.55 * S]
    ], 6);
    rocketGeo.rotateX(Math.PI * 0.5);

    const fletchGeo = makeRoundedBox(0.006 * S, 0.044 * S, 0.11 * S, 0.002 * S, 1, 2.4);
    const emberTipGeo = new THREE.SphereGeometry(0.013 * S, 6, 6);

    for (let r = 0; r < L.rackRows; r++) {
        const ry = -((L.rackRows - 1) * 0.5) * L.rowPitch + r * L.rowPitch;
        for (let c = 0; c < L.rackCols; c++) {
            const cx = -((L.rackCols - 1) * 0.5) * L.colPitch + c * L.colPitch;
            const staggerZ = ((r + c) % 2 === 0 ? 0.012 : -0.010) * S;
            const rocket = makeMesh(`singijeon_${r + 1}_${c + 1}`, rocketGeo, matPaper);
            rocket.position.set(cx, ry, staggerZ);
            launcherOffset.add(rocket);

            if ((r + c) % 2 === 0) {
                const fl = makeMesh(`singijeon_fletch_${r + 1}_${c + 1}`, fletchGeo, matFletch);
                fl.position.set(cx, ry, -0.37 * S + staggerZ);
                launcherOffset.add(fl);
            }
            if ((r === L.rackRows - 1 && (c === 1 || c === L.rackCols - 2)) || (r === Math.floor(L.rackRows * 0.5) && c === Math.floor(L.rackCols * 0.5))) {
                const ember = makeMesh(`fuse_ember_${r + 1}_${c + 1}`, emberTipGeo, matEmber, false);
                ember.position.set(cx, ry + 0.016 * S, 0.26 * S + staggerZ);
                launcherOffset.add(ember);
            }
        }
    }
    rocketGeo.dispose();
    fletchGeo.dispose();
    emberTipGeo.dispose();

    // Rear master ignition fuse manifold cords
    for (let r = 0; r < L.rackRows; r += 2) {
        const ry = -((L.rackRows - 1) * 0.5) * L.rowPitch + r * L.rowPitch;
        const fusePts = [
            [-L.rackInnerW * 0.44, ry, -L.rackDepth * 0.5 - 0.04 * S],
            [0, ry - 0.025 * S, -L.rackDepth * 0.5 - 0.075 * S],
            [L.rackInnerW * 0.44, ry, -L.rackDepth * 0.5 - 0.04 * S]
        ];
        const fuseGeo = makeTaperedTube(fusePts, 0.008 * S, 8, 6, { profile: 'round', capEnds: true });
        launcherOffset.add(makeMesh(`ignition_fuse_row_${r + 1}`, fuseGeo, matLeather));
        fuseGeo.dispose();
    }

    // ---- 6. Rear Gunpowder & Matchcord Supply Chest (Back-3/4 Polish) ----
    const chestBody = markNamedPart(makeMesh(
        'powder_chest_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.018 * S, 2, 2.5)),
        matWoodDark
    ));
    chestBody.position.set(0, L.deckY + 0.055 * S + L.chestH * 0.5, L.chestZ);
    chassisPivot.add(chestBody);

    const chestRecess = makeMesh('powder_chest_panel', makeRecessedPanel(L.chestW * 0.78, L.chestH * 0.62, 0.035 * S, 0.02 * S, 0.018 * S, 0.006 * S), matWood);
    chestRecess.rotation.y = Math.PI;
    chestRecess.position.set(0, L.deckY + 0.055 * S + L.chestH * 0.5, L.chestZ - L.chestD * 0.5 + 0.006 * S);
    chassisPivot.add(chestRecess);

    const ammoLidPivot = markNamedPart(mountPivotAtLocal('ammo_lid_pivot', chassisPivot, [0, L.deckY + 0.055 * S + L.chestH, L.chestZ + L.chestD * 0.5], {
        role: 'lid_hinge', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    const lidPreviewRad = elevationRatio > 0.65 ? THREE.MathUtils.degToRad(24) : 0;
    const ammoLidOffset = makeOffsetGroup(ammoLidPivot, 'ammo_lid_offset', { rot: [lidPreviewRad, 0, 0] });
    const chestLid = makeMesh('powder_chest_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.chestW + 0.028 * S, 0.055 * S, L.chestD + 0.028 * S, 0.014 * S, 2, 2.5)), matWood);
    chestLid.position.set(0, 0.028 * S, -L.chestD * 0.5);
    const chestHasp = makeMesh('powder_chest_hasp', makeRoundedBox(0.068 * S, 0.088 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    chestHasp.position.set(0, -0.012 * S, -L.chestD - 0.014 * S);
    ammoLidOffset.add(chestLid, chestHasp);

    // ---- 7. Optional Front Mantlet Shield & Asymmetric Siege Accents ----
    if (hasMantletShield) {
        const shieldW = L.bedHalfW * 2.02;
        const shieldH = 0.52 * S;
        const shieldBoard = markNamedPart(makeMesh(
            'front_mantlet_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.068 * S, 0.016 * S, 2, 2.5)),
            matWood
        ));
        shieldBoard.position.set(0, L.deckY + shieldH * 0.48, L.bedFrontZ - 0.02 * S);
        shieldBoard.rotation.x = -0.14;
        chassisPivot.add(shieldBoard);

        const bandGeo = makeRoundedBox(shieldW + 0.016 * S, 0.048 * S, 0.082 * S, 0.008 * S, 1, 2.6);
        for (const by of [-0.16 * S, 0.16 * S]) {
            const band = makeMesh(`mantlet_band_${by > 0 ? 't' : 'b'}`, bandGeo, matIron);
            band.position.set(0, L.deckY + shieldH * 0.48 + by, L.bedFrontZ - 0.02 * S - by * 0.14);
            band.rotation.x = -0.14;
            chassisPivot.add(band);
        }
        bandGeo.dispose();

        mountSurfaceDecal('decal_mantlet_front', shieldBoard, shieldDecalMat, [shieldH * 0.72, shieldH * 0.72], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        // Asymmetric Left (+X): War Banner Mast & Flowing Pennant
        const mastX = L.bedHalfW + 0.02 * S;
        const mastZ = L.bedRearZ + 0.16 * S;
        const mastTopY = L.deckY + 1.56 * S;
        makeStrutBetween('banner_mast', [mastX, L.deckY - 0.02 * S, mastZ], [mastX, mastTopY, mastZ], [0.024 * S, 0.018 * S], matWoodDark, { parent: chassisPivot });
        makeStrutBetween('banner_crossbar', [mastX, mastTopY - 0.08 * S, mastZ], [mastX, mastTopY - 0.08 * S, mastZ - 0.34 * S], 0.014 * S, matBrass, { parent: chassisPivot });

        const finialGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.03 * S], [0.012 * S, 0.08 * S], [0, 0.16 * S]], 8);
        const finial = makeMesh('banner_finial', finialGeo, matBrass);
        finial.position.set(mastX, mastTopY - 0.01 * S, mastZ);
        chassisPivot.add(finial);
        finialGeo.dispose();

        const pennantGeo = makeSubdividedSheet(0.30 * S, 0.68 * S, 0.012 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: -0.055 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
        });
        const pennant = makeMesh('war_banner_pennant', pennantGeo, matCloth);
        pennant.rotation.y = Math.PI * 0.5;
        pennant.position.set(mastX, mastTopY - 0.09 * S, mastZ - 0.18 * S);
        chassisPivot.add(pennant);
        pennantGeo.dispose();
    }

    // Asymmetric Right (-X): Hanging Slow-Match Ember Brazier & Spare Fire-Arrow Quiver
    const hookPts = [
        [-L.bedHalfW - 0.01 * S, L.deckY + 0.03 * S, L.chestZ + 0.14 * S],
        [-L.bedHalfW - 0.12 * S, L.deckY + 0.28 * S, L.chestZ + 0.14 * S],
        [-L.bedHalfW - 0.20 * S, L.deckY + 0.24 * S, L.chestZ + 0.14 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.012 * S, 10, 6, { profile: 'round', capEnds: true });
    chassisPivot.add(makeMesh('brazier_hook', hookGeo, matIron));
    hookGeo.dispose();

    const brazierGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.012 * S], [0.085 * S, 0.085 * S],
        [0.092 * S, 0.13 * S], [0.068 * S, 0.13 * S], [0.058 * S, 0.06 * S], [0, 0.05 * S]
    ], 12);
    const brazierPot = makeMesh('ember_brazier_pot', brazierGeo, matIron);
    brazierPot.position.set(-L.bedHalfW - 0.20 * S, L.deckY + 0.04 * S, L.chestZ + 0.14 * S);
    chassisPivot.add(brazierPot);
    brazierGeo.dispose();

    const coalGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
    coalGeo.scale(1.0, 0.65, 1.0);
    const coalCore = makeMesh('ember_brazier_coals', coalGeo, matEmber, false);
    coalCore.position.set(-L.bedHalfW - 0.20 * S, L.deckY + 0.145 * S, L.chestZ + 0.14 * S);
    chassisPivot.add(coalCore);
    coalGeo.dispose();

    // Spare arrow bundle strapped along right side rail
    const quiverGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.078 * S, 0.54 * S], [0.060 * S, 0.54 * S], [0.052 * S, 0.04 * S], [0, 0.04 * S]], 10);
    quiverGeo.rotateX(Math.PI * 0.5);
    const quiver = makeMesh('spare_arrow_quiver', quiverGeo, matLeather);
    quiver.position.set(-L.bedHalfW - 0.075 * S, L.deckY + 0.02 * S, -0.42 * S);
    chassisPivot.add(quiver);
    quiverGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.24 * S, L.handleTipZ + 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', launcherOffset, [0, 0, L.rackDepth * 0.5 + 0.44 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('quiver_slot', chassisPivot, [-L.bedHalfW - 0.075 * S, L.deckY + 0.02 * S, -0.14 * S], [0, 0, 0], { accepts: ['ammo_quiver', 'projectile'] });

    addAutoCollider(chassisPivot, { name: 'col_hwacha_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rackBody, { name: 'col_hwacha_launcher', type: 'box', parentNode: barrelPitchPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_hwacha_axle_wheels',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.rWheel, L.axleZ],
        halfExtents: [L.trackHalfW + L.tireW * 0.55, L.rWheel, L.rWheel],
        layer: 'vehicle'
    });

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
            wheelbase: Number(Math.abs(L.axleZ - L.kickstandZ).toFixed(4))
        }
    });
}
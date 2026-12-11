// Asset: siege_horse_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Armored Siege Horse Cart

export const meta = {
    id: 'siege_horse_cart',
    name: 'Siege Horse Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_ramp', 'horse_hitch', 'cargo_transport'],
    sceneTags: ['siege', 'medieval', 'cart', 'wagon', 'horse_drawn', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.1, step: 0.15 },
        hasArmoredRoof: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Oak Mantlet', values: { colorway: 'iron_oak', accentColor: '', bedLength: 2.6, hasArmoredRoof: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Supply Cart', values: { colorway: 'iron_oak', accentColor: '', bedLength: 2.2, hasArmoredRoof: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Royal Siege Ramp Open', values: { colorway: 'royal_crimson', accentColor: '', bedLength: 3.1, hasArmoredRoof: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Brazier', values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bedLength: 2.75, hasArmoredRoof: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Assault Wagon', values: { colorway: 'royal_crimson', accentColor: '#FFBE0B', bedLength: 2.45, hasArmoredRoof: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_warhorse_mount', 'medieval_battering_ram', 'siege_ballista_turret', 'wooden_castle_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'obsidian_siege'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.2, 3.1, 2.6);
    const hasArmoredRoof = options.hasArmoredRoof !== undefined ? Boolean(options.hasArmoredRoof) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasArmoredRoof, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { wood: '#9C6B3F', darkWood: '#633F22', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', glow: '#FF9E2C' },
        royal_crimson: { wood: '#8B5A34', darkWood: '#52321A', iron: '#434C58', brass: '#E2B44F', cloth: '#B82538', leather: '#4E2F1B', glow: '#FFBE0B' },
        obsidian_siege: { wood: '#5A4638', darkWood: '#382B22', iron: '#2A2F38', brass: '#C48E3A', cloth: '#3B4C7A', leather: '#3B281C', glow: '#FF7B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedLen: bedLength * S,
        bedW: 1.48 * S,
        halfBedW: 0.74 * S,
        rWheel: 0.48 * S,
        tireW: 0.14 * S,
        rHub: 0.115 * S,
        rSpoke: 0.026 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ: bedLength * 0.30 * S,
        rearAxleZ: -bedLength * 0.32 * S,
        bedFloorY: 0.62 * S,
        wallH: 0.78 * S,
        wallThick: 0.085 * S,
        roofEaveY: 1.88 * S,
        roofRidgeY: 2.26 * S,
        hitchLen: 1.38 * S,
        hitchY: 0.64 * S,
        hitchHalfW: 0.40 * S,
        hitchTipZ: (bedLength * 0.5 + 1.38) * S,
        hasArmoredRoof
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.79, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_siege_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
        if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(gx);
            setDayEmissive(matByName.mat_siege_ember, gx, 0.32);
            setNightEmissive(matByName.mat_siege_ember, gx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Timber Underframe & Cross-Bearers
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.bedLen + 0.14 * S, 0.018 * S, 2, 2.4));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, railGeo, matDarkWood);
        rail.position.set(sgn * (L.halfBedW - 0.14 * S), L.bedFloorY - 0.07 * S, 0);
        chassisPivot.add(rail);

        const bolsterF = makeMesh(`bolster_f_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.3), matIron);
        bolsterF.position.set(sgn * (L.halfBedW - 0.14 * S), L.rWheel + 0.06 * S, L.frontAxleZ);
        const bolsterR = makeMesh(`bolster_r_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.3), matIron);
        bolsterR.position.set(sgn * (L.halfBedW - 0.14 * S), L.rWheel + 0.06 * S, L.rearAxleZ);
        chassisPivot.add(bolsterF, bolsterR);
        void idx;
    }
    railGeo.dispose();

    const bearerGeo = makeRoundedBox(L.bedW + 0.04 * S, 0.095 * S, 0.12 * S, 0.015 * S, 2, 2.4);
    for (const [i, zB] of [-L.bedLen * 0.44, 0, L.bedLen * 0.44].entries()) {
        const bearer = makeMesh(`cross_bearer_${i}`, bearerGeo, matDarkWood);
        bearer.position.set(0, L.bedFloorY - 0.055 * S, zB);
        chassisPivot.add(bearer);
    }
    bearerGeo.dispose();

    // Planked Deck Floor
    const deckPlankCount = 5;
    const plankW = (L.bedW - 0.08 * S) / deckPlankCount;
    const plankGeo = makeRoundedBox(plankW - 0.012 * S, 0.065 * S, L.bedLen - 0.04 * S, 0.012 * S, 2, 2.4);
    for (let i = 0; i < deckPlankCount; i++) {
        const px = -L.halfBedW + 0.04 * S + plankW * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
        plank.position.set(px, L.bedFloorY + 0.015 * S, 0);
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // 2. Twin Front Horse Hitch Shafts (Thills) & Singletree Yoke
    const rShaft = 0.042 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * (L.halfBedW - 0.16 * S), L.bedFloorY - 0.05 * S, L.bedLen * 0.36],
            [sgn * (L.hitchHalfW + 0.08 * S), L.hitchY - 0.02 * S, L.bedLen * 0.5 + L.hitchLen * 0.32],
            [sgn * L.hitchHalfW, L.hitchY + 0.04 * S, L.bedLen * 0.5 + L.hitchLen * 0.72],
            [sgn * (L.hitchHalfW - 0.03 * S), L.hitchY + 0.06 * S, L.hitchTipZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [rShaft * 1.18, rShaft, rShaft * 0.9, rShaft * 0.76], 12, 8);
        chassisPivot.add(markNamedPart(makeMesh(`hitch_shaft_${tag}`, shaftGeo, matDarkWood)));
        shaftGeo.dispose();

        const tipCap = makeMesh(`hitch_tip_cap_${tag}`, makeRoundedBox(0.085 * S, 0.085 * S, 0.11 * S, 0.016 * S, 2, 2.4), matIron);
        tipCap.position.set(sgn * (L.hitchHalfW - 0.03 * S), L.hitchY + 0.06 * S, L.hitchTipZ - 0.02 * S);
        const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 6, 12);
        const ring = makeMesh(`harness_ring_${tag}`, ringGeo, matBrass);
        ring.position.set(sgn * (L.hitchHalfW - 0.03 * S), L.hitchY + 0.06 * S, L.hitchTipZ + 0.045 * S);
        chassisPivot.add(tipCap, ring);
        ringGeo.dispose();
    }

    const yokePts = [
        [-L.hitchHalfW - 0.04 * S, L.hitchY + 0.01 * S, L.bedLen * 0.5 + L.hitchLen * 0.28],
        [0, L.hitchY + 0.05 * S, L.bedLen * 0.5 + L.hitchLen * 0.34],
        [L.hitchHalfW + 0.04 * S, L.hitchY + 0.01 * S, L.bedLen * 0.5 + L.hitchLen * 0.28]
    ];
    const yokeGeo = makeTaperedTube(yokePts, [0.038 * S, 0.052 * S, 0.038 * S], 10, 8);
    chassisPivot.add(markNamedPart(makeMesh('singletree_yoke', yokeGeo, matWood)));
    yokeGeo.dispose();

    const yokePin = makeMesh('yoke_center_clamp', makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.018 * S, 2, 2.4), matIron);
    yokePin.position.set(0, L.hitchY + 0.05 * S, L.bedLen * 0.5 + L.hitchLen * 0.34);
    chassisPivot.add(yokePin);

    // 3. Armored Side Mantlet Walls, Iron Straps & Front Glacis Shield
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallH, L.bedLen - 0.06 * S, 0.018 * S, 2, 2.35));
    const strapGeo = makeRoundedBox(L.wallThick + 0.028 * S, L.wallH + 0.02 * S, 0.085 * S, 0.012 * S, 2, 2.4);
    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 6, 6);
    const railCapGeo = makeRoundedBox(L.wallThick + 0.036 * S, 0.075 * S, L.bedLen - 0.02 * S, 0.016 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfBedW - L.wallThick * 0.5);
        const wallY = L.bedFloorY + L.wallH * 0.5 + 0.02 * S;
        const wall = markNamedPart(makeMesh(`side_mantlet_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(wallX, wallY, 0);
        wall.rotation.z = -sgn * 0.075;
        chassisPivot.add(wall);

        const capRail = makeMesh(`side_wall_cap_${tag}`, railCapGeo, matIron);
        capRail.position.set(wallX + sgn * 0.032 * S, L.bedFloorY + L.wallH + 0.03 * S, 0);
        chassisPivot.add(capRail);

        for (const [si, zFrac] of [-0.38, 0.0, 0.38].entries()) {
            const strap = makeMesh(`side_iron_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(wallX, wallY, L.bedLen * zFrac);
            strap.rotation.z = -sgn * 0.075;
            chassisPivot.add(strap);

            const riv = makeMesh(`strap_rivet_${tag}_${si}`, rivetGeo, matBrass);
            riv.position.set(wallX + sgn * (L.wallThick * 0.5 + 0.016 * S), wallY + L.wallH * 0.28, L.bedLen * zFrac);
            chassisPivot.add(riv);
        }
    }
    sideWallGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();
    railCapGeo.dispose();

    // Front Armored Glacis Shield & Recessed Viewing Slit
    const frontShieldH = L.wallH + 0.14 * S;
    const frontGlacis = markNamedPart(makeMesh(
        'front_armored_glacis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, frontShieldH, 0.095 * S, 0.02 * S, 2, 2.4)),
        matWood
    ));
    frontGlacis.position.set(0, L.bedFloorY + frontShieldH * 0.5 + 0.01 * S, L.bedLen * 0.5 - 0.03 * S);
    frontGlacis.rotation.x = 0.12;
    chassisPivot.add(frontGlacis);

    const glacisRimTop = makeMesh('glacis_iron_trim', makeRoundedBox(L.bedW + 0.08 * S, 0.09 * S, 0.12 * S, 0.016 * S, 2, 2.4), matIron);
    glacisRimTop.position.set(0, L.bedFloorY + frontShieldH + 0.01 * S, L.bedLen * 0.5 + 0.025 * S);
    const viewSlit = makeMesh('glacis_arrow_slit', makeRecessedPanel(0.54 * S, 0.16 * S, 0.075 * S, 0.028 * S, 0.045 * S, 0.008 * S), matIron);
    viewSlit.position.set(0, L.bedFloorY + frontShieldH - 0.17 * S, L.bedLen * 0.5 + 0.028 * S);
    viewSlit.rotation.x = 0.12;
    chassisPivot.add(glacisRimTop, viewSlit);

    mountSurfaceDecal('front_heraldry_decal', frontGlacis, matHeraldryDecal, [0.46 * S, 0.46 * S], {
        face: '+z',
        offsetUV: [0, -0.09 * S],
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto'
    });

    // 4. Driver's Bench & Footplate
    const driverSeatY = L.bedFloorY + 0.34 * S;
    const driverSeatZ = L.bedLen * 0.5 - 0.38 * S;
    const benchPlank = markNamedPart(makeMesh('driver_bench', makeRoundedBox(L.bedW - 0.20 * S, 0.07 * S, 0.36 * S, 0.016 * S, 2, 2.4), matDarkWood));
    benchPlank.position.set(0, driverSeatY, driverSeatZ);
    const cushion = makeMesh('driver_cushion', makeRoundedBox(0.56 * S, 0.08 * S, 0.30 * S, 0.026 * S, 2, 2.2), matLeather);
    cushion.position.set(0, driverSeatY + 0.055 * S, driverSeatZ);
    const footplate = makeMesh('driver_footplate', makeRoundedBox(0.84 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.4), matIron);
    footplate.position.set(0, L.bedFloorY + 0.065 * S, L.bedLen * 0.5 - 0.14 * S);
    chassisPivot.add(benchPlank, cushion, footplate);

    for (const sgn of [-1, 1]) {
        const leg = makeMesh(`bench_support_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.34 * S, 0.26 * S, 0.014 * S, 2, 2.4), matIron);
        leg.position.set(sgn * (L.halfBedW - 0.18 * S), L.bedFloorY + 0.18 * S, driverSeatZ);
        chassisPivot.add(leg);
    }

    // 5. Articulated Rear Siege Boarding Ramp (Tailgate)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.03 * S, -L.bedLen * 0.5 + 0.02 * S], {
        role: 'ramp_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * (Math.PI * 0.52), 0, 0] });
    const rampPanel = markNamedPart(makeMesh(
        'tailgate_ramp_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.14 * S, L.wallH - 0.02 * S, 0.085 * S, 0.018 * S, 2, 2.35)),
        matWood
    ));
    rampPanel.position.set(0, (L.wallH - 0.02 * S) * 0.5, 0);
    tailgateOffset.add(rampPanel);

    const cleatGeo = makeRoundedBox(L.bedW - 0.28 * S, 0.055 * S, 0.045 * S, 0.010 * S, 2, 2.4);
    for (const [ci, yFrac] of [0.22, 0.50, 0.78].entries()) {
        const cleat = makeMesh(`ramp_cleat_${ci}`, cleatGeo, matDarkWood);
        cleat.position.set(0, L.wallH * yFrac, 0.042 * S);
        tailgateOffset.add(cleat);
    }
    cleatGeo.dispose();

    const hingeGeo = makeRoundedBox(0.085 * S, L.wallH * 0.82, 0.036 * S, 0.010 * S, 2, 2.4);
    const knuckleGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.13 * S, 8);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`ramp_hinge_strap_${tag}`, hingeGeo, matIron);
        strap.position.set(sgn * (L.halfBedW - 0.24 * S), L.wallH * 0.44, -0.042 * S);
        const knuckle = makeMesh(`ramp_hinge_knuckle_${tag}`, knuckleGeo, matIron);
        knuckle.position.set(sgn * (L.halfBedW - 0.24 * S), 0, -0.02 * S);
        tailgateOffset.add(strap, knuckle);
    }
    hingeGeo.dispose();
    knuckleGeo.dispose();

    // 6. Optional Armored Siege Mantlet Roof (Structure Knob)
    if (L.hasArmoredRoof) {
        const postH = L.roofEaveY - (L.bedFloorY + L.wallH) + 0.14 * S;
        const postGeo = makeRoundedBox(0.095 * S, postH, 0.095 * S, 0.016 * S, 2, 2.4);
        const postBaseY = L.bedFloorY + L.wallH - 0.04 * S + postH * 0.5;
        for (const [pi, [px, pz]] of [
            [L.halfBedW - 0.07 * S, L.bedLen * 0.36],
            [-(L.halfBedW - 0.07 * S), L.bedLen * 0.36],
            [L.halfBedW - 0.07 * S, -L.bedLen * 0.40],
            [-(L.halfBedW - 0.07 * S), -L.bedLen * 0.40]
        ].entries()) {
            const post = makeMesh(`roof_post_${pi}`, postGeo, matDarkWood);
            post.position.set(px, postBaseY, pz);
            chassisPivot.add(post);
        }
        postGeo.dispose();

        const roofLen = L.bedLen * 0.94;
        const roofZ = -L.bedLen * 0.02;
        const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', makeRoundedBox(0.14 * S, 0.13 * S, roofLen + 0.12 * S, 0.02 * S, 2, 2.4), matIron));
        ridgeBeam.position.set(0, L.roofRidgeY, roofZ);
        chassisPivot.add(ridgeBeam);

        const slopeRise = L.roofRidgeY - L.roofEaveY;
        const slopeRun = L.halfBedW + 0.16 * S;
        const slopeW = Math.hypot(slopeRise, slopeRun);
        const slopeAng = Math.atan2(slopeRise, slopeRun);
        const roofPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeW, 0.085 * S, roofLen, 0.018 * S, 2, 2.4));
        const roofRibGeo = makeRoundedBox(slopeW + 0.02 * S, 0.045 * S, 0.09 * S, 0.010 * S, 2, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const panel = markNamedPart(makeMesh(`armored_roof_slope_${tag}`, roofPanelGeo, matWood));
            panel.position.set(sgn * (slopeRun * 0.5), L.roofEaveY + slopeRise * 0.5, roofZ);
            panel.rotation.z = -sgn * slopeAng;
            chassisPivot.add(panel);

            for (const [ri, zOff] of [-roofLen * 0.34, 0, roofLen * 0.34].entries()) {
                const rib = makeMesh(`roof_iron_rib_${tag}_${ri}`, roofRibGeo, matIron);
                rib.position.set(sgn * (slopeRun * 0.5), L.roofEaveY + slopeRise * 0.5 + 0.042 * S, roofZ + zOff);
                rib.rotation.z = -sgn * slopeAng;
                chassisPivot.add(rib);
            }
        }
        roofPanelGeo.dispose();
        roofRibGeo.dispose();
    }

    // 7. Siege Payload (Inside Bed) & Hero Asymmetry (Left Shield + War Banner, Right Brazier/Lantern)
    const crate = markNamedPart(makeMesh('siege_supply_crate', makeRoundedBox(0.52 * S, 0.42 * S, 0.54 * S, 0.022 * S, 2, 2.4), matWood));
    crate.position.set(0.32 * S, L.bedFloorY + 0.25 * S, -0.18 * S);
    crate.rotation.y = (rand() - 0.5) * 0.12;
    const crateBand = makeMesh('crate_iron_band', makeRoundedBox(0.55 * S, 0.07 * S, 0.57 * S, 0.012 * S, 2, 2.4), matIron);
    crateBand.position.copy(crate.position);
    crateBand.rotation.copy(crate.rotation);
    chassisPivot.add(crate, crateBand);

    const rKeg = 0.22 * S;
    const kegGeo = makeLatheProfile([
        [0, 0], [rKeg * 0.80, 0], [rKeg * 0.84, 0.05 * S], [rKeg, 0.24 * S],
        [rKeg * 0.84, 0.43 * S], [rKeg * 0.80, 0.48 * S], [0, 0.48 * S]
    ], 12);
    const keg = markNamedPart(makeMesh('pitch_keg_barrel', kegGeo, matDarkWood));
    keg.position.set(-0.34 * S, L.bedFloorY + 0.04 * S, -0.12 * S);
    const kegRingGeo = new THREE.TorusGeometry(rKeg * 0.96, 0.016 * S, 6, 12);
    kegRingGeo.rotateX(Math.PI * 0.5);
    const kegBand1 = makeMesh('keg_band_bot', kegRingGeo, matIron);
    kegBand1.position.set(-0.34 * S, L.bedFloorY + 0.16 * S, -0.12 * S);
    const kegBand2 = makeMesh('keg_band_top', kegRingGeo, matIron);
    kegBand2.position.set(-0.34 * S, L.bedFloorY + 0.38 * S, -0.12 * S);
    chassisPivot.add(keg, kegBand1, kegBand2);
    kegGeo.dispose();
    kegRingGeo.dispose();

    // Bundled Siege Timbers / Bolts on Floor
    const timberGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.96 * S, 8);
    timberGeo.rotateX(Math.PI * 0.5);
    for (const [ti, [tx, ty]] of [[0.0, 0.09], [-0.09, 0.09], [-0.045, 0.17]].entries()) {
        const log = makeMesh(`siege_bolt_timber_${ti}`, timberGeo, matWood);
        log.position.set(tx * S, L.bedFloorY + ty * S, -L.bedLen * 0.26);
        chassisPivot.add(log);
    }
    timberGeo.dispose();

    // Left Flank Asymmetry: Strapped Pavise Shield + Rear-Left War Banner
    const flankShield = markNamedPart(makeMesh(
        'flank_pavise_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.58 * S, 0.44 * S, 0.018 * S, 2, 2.3)),
        matIron
    ));
    flankShield.position.set(L.halfBedW + 0.045 * S, L.bedFloorY + L.wallH * 0.54, 0.05 * S);
    flankShield.rotation.z = -0.075;
    chassisPivot.add(flankShield);
    mountSurfaceDecal('flank_shield_decal', flankShield, matHeraldryDecal, [0.34 * S, 0.44 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto'
    });

    const bannerPoleH = 1.65 * S;
    const bannerBaseY = L.bedFloorY + L.wallH * 0.65;
    const bannerX = L.halfBedW + 0.02 * S;
    const bannerZ = -L.bedLen * 0.42;
    const bannerPole = markNamedPart(makeMesh('war_banner_pole', new THREE.CylinderGeometry(0.024 * S, 0.030 * S, bannerPoleH, 8), matDarkWood));
    bannerPole.position.set(bannerX, bannerBaseY + bannerPoleH * 0.5, bannerZ);
    const finial = makeMesh('war_banner_finial', new THREE.OctahedronGeometry(0.065 * S, 0), matBrass);
    finial.position.set(bannerX, bannerBaseY + bannerPoleH + 0.05 * S, bannerZ);
    const pennantGeo = makeSubdividedSheet(0.56 * S, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.05 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: true
    });
    const pennant = markNamedPart(makeMesh('war_banner_pennant', pennantGeo, matCloth));
    pennant.rotation.y = Math.PI * 0.5;
    pennant.position.set(bannerX, bannerBaseY + bannerPoleH - 0.24 * S, bannerZ - 0.29 * S);
    chassisPivot.add(bannerPole, finial, pennant);
    pennantGeo.dispose();

    // Right Front Asymmetry: Forged Iron Storm Lantern & Night Ember Core
    const lanternX = -(L.halfBedW + 0.14 * S);
    const lanternY = L.bedFloorY + L.wallH + 0.28 * S;
    const lanternZ = L.bedLen * 0.42;
    makeStrutBetween('lantern_jib_arm', [-(L.halfBedW - 0.02 * S), L.bedFloorY + L.wallH - 0.02 * S, lanternZ], [lanternX, lanternY + 0.12 * S, lanternZ], 0.022 * S, matIron, { parent: chassisPivot });
    const lanternCap = makeMesh('storm_lantern_cap', makeLatheProfile([[0, 0.12 * S], [0.095 * S, 0.05 * S], [0.11 * S, 0], [0, 0]], 8), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.03 * S, lanternZ);
    const lanternBase = makeMesh('storm_lantern_base', makeRoundedBox(0.15 * S, 0.05 * S, 0.15 * S, 0.012 * S, 2, 2.4), matIron);
    lanternBase.position.set(lanternX, lanternY - 0.13 * S, lanternZ);
    const lanternGlow = markNamedPart(makeMesh('storm_lantern_ember', makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.022 * S, 2, 2.2), matEmber, false));
    lanternGlow.position.set(lanternX, lanternY - 0.04 * S, lanternZ);
    chassisPivot.add(lanternCap, lanternBase, lanternGlow);

    // 8. Heavy Axles & 4 Spoked Iron-Rimmed Siege Wheels (Radial X AO)
    const rimIronGeo = new THREE.TorusGeometry(L.rWheel - 0.032 * S, 0.034 * S, 8, 20);
    rimIronGeo.rotateY(Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.088 * S, 0.052 * S, 8, 20);
    felloeGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rHub * 0.72, -0.10 * S], [L.rHub, -0.05 * S],
        [L.rHub, 0.05 * S], [L.rHub * 0.72, 0.10 * S], [0, 0.10 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.56, 0], [L.rHub * 0.44, 0.045 * S], [0, 0.06 * S]
    ], 10);
    const spokeGeo = makeRoundedBox(L.rSpoke * 1.5, L.rWheel - 0.13 * S, L.rSpoke * 1.6, 0.008 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const ironBand = makeMesh(`wheel_tire_${axleTag}${side}`, rimIronGeo, matWheelIron);
            const felloe = makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood);
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood);
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matBrass);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.x = sgn * 0.085 * S;
            wPivot.add(ironBand, felloe, hub, cap);

            const spokeCount = 8;
            const spokeMidR = (L.rHub * 0.72 + (L.rWheel - 0.09 * S)) * 0.5;
            for (let k = 0; k < spokeCount; k++) {
                const ang = (k / spokeCount) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    rimIronGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, driverSeatY + 0.09 * S, driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.hitchY + 0.09 * S, L.bedLen * 0.5 + L.hitchLen * 0.34], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.05 * S, -L.bedLen * 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tailgate_ramp', type: 'box', parentNode: tailgateOffset,
        center: [0, L.wallH * 0.48, 0],
        halfExtents: [L.bedW * 0.44, L.wallH * 0.48, 0.06 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
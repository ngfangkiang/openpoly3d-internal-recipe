// Asset: pioneer_covered_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Frontier Covered Wagon
export const meta = {
    id: 'pioneer_covered_wagon',
    name: 'Pioneer Covered Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'hitchable_tongue'],
    sceneTags: ['vehicle', 'wagon', 'covered_wagon', 'wild_west', 'frontier', 'pioneer', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'prairie_oak', options: ['prairie_oak', 'redwood_trail', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        hasCanvasCanopy: { type: 'boolean', group: 'structure', default: true },
        tailgateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prairie Schooner', values: { colorway: 'prairie_oak', accentColor: '', bedLength: 3.2, hasCanvasCanopy: true, tailgateOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Supply Cart', values: { colorway: 'weathered_pine', accentColor: '', bedLength: 2.8, hasCanvasCanopy: false, tailgateOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Conestoga', values: { colorway: 'redwood_trail', accentColor: '', bedLength: 3.8, hasCanvasCanopy: true, tailgateOpen: 0.5, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail Wagon', values: { colorway: 'prairie_oak', accentColor: '#FF9E2C', bedLength: 3.4, hasCanvasCanopy: true, tailgateOpen: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Freight Bed', values: { colorway: 'redwood_trail', accentColor: '#D4A24C', bedLength: 3.0, hasCanvasCanopy: false, tailgateOpen: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_stagecoach', 'draft_horse_mount', 'wooden_supply_crates', 'wild_west_dirt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['prairie_oak', 'redwood_trail', 'weathered_pine'], 'prairie_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.8, 3.8, 3.2);
    const hasCanvasCanopy = options.hasCanvasCanopy !== undefined ? Boolean(options.hasCanvasCanopy) : true;
    const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasCanvasCanopy, tailgateOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        prairie_oak: { wood: '#9C6B3F', darkWood: '#6E4726', canvas: '#EFE5D1', stripe: '#A84232', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', light: '#FF9E2C' },
        redwood_trail: { wood: '#8B452F', darkWood: '#592B1E', canvas: '#F3EAD8', stripe: '#2F5D50', leather: '#4B2E1B', iron: '#343A42', brass: '#DFAF52', light: '#FFB347' },
        weathered_pine: { wood: '#8C7A64', darkWood: '#5D4F3E', canvas: '#E4DAC8', stripe: '#3B5B7A', leather: '#523B29', iron: '#3E454E', brass: '#C99B49', light: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.prairie_oak;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        bedL: bedLength * S,
        bedHalfL: bedLength * 0.5 * S,
        bedW: 1.44 * S,
        bedHalfW: 0.72 * S,
        bedH: 0.58 * S,
        plankT: 0.055 * S,
        bedFloorY: 0.86 * S,
        bedTopY: (0.86 + 0.58) * S,
        rWheelFront: 0.46 * S,
        rWheelRear: 0.54 * S,
        wheelW: 0.11 * S,
        frontAxleZ: (bedLength * 0.34) * S,
        rearAxleZ: -(bedLength * 0.34) * S,
        trackHalfW: 0.90 * S,
        canopyArchH: 1.18 * S,
        canopyTopY: (0.86 + 0.58 + 1.18) * S,
        benchSeatY: (0.86 + 0.44) * S,
        benchZ: (bedLength * 0.5 - 0.24) * S,
        tongueLen: 1.52 * S,
        hasCanvasCanopy
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_wagon_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matStripe = makeMat('mat_wagon_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wagon_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelWood = makeMat('mat_wagon_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wagon_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_wagon_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRope = makeMat('mat_wagon_rope', 'secondary_trim', { color: '#C4A574', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', { color: '#FFF2CC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_wagon_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wagon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2516';
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#EFE5D1';
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#EFE5D1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('FRONTIER EXPRESS', w * 0.5, h * 0.38, w - 96);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('OVERLAND TRAIL  *  1869', w * 0.5, h * 0.68, w - 110);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.prairie_oak;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_wheel_wood) matByName.mat_wagon_wheel_wood.color.set(p.wood);
        if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_stripe) matByName.mat_wagon_stripe.color.set(p.stripe);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
        if (matByName.mat_wagon_wheel_iron) matByName.mat_wagon_wheel_iron.color.set(p.iron);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_wheel_brass) matByName.mat_wagon_wheel_brass.color.set(p.brass);
        if (matByName.mat_wagon_light) {
            matByName.mat_wagon_light.color.set(lx);
            setDayEmissive(matByName.mat_wagon_light, lx, 0.35);
            setNightEmissive(matByName.mat_wagon_light, lx, 1.65);
        }
    });

    function buildSpokedWheel(prefix, parent, rWheel, tireW, spokeCount) {
        const wGroup = makeGroup(`${prefix}_grp`);
        const seg = lodSeg(22, 14);
        const halfW = tireW * 0.5;
        const ironThick = 0.022 * S;
        const felloeThick = 0.058 * S;
        const rInnerFelloe = rWheel - ironThick - felloeThick;

        const tireGeo = makeLatheProfile([
            [rWheel - ironThick, -halfW * 0.96],
            [rWheel, -halfW * 0.90],
            [rWheel, halfW * 0.90],
            [rWheel - ironThick, halfW * 0.96],
            [rWheel - ironThick, -halfW * 0.96]
        ], seg);
        tireGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${prefix}_iron_tire`, tireGeo, matWheelIron));
        tireGeo.dispose();

        const felloeGeo = makeLatheProfile([
            [rInnerFelloe, -halfW * 0.88],
            [rWheel - ironThick + 0.004 * S, -halfW * 0.86],
            [rWheel - ironThick + 0.004 * S, halfW * 0.86],
            [rInnerFelloe, halfW * 0.88],
            [rInnerFelloe, -halfW * 0.88]
        ], seg);
        felloeGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${prefix}_wood_felloe`, felloeGeo, matWheelWood));
        felloeGeo.dispose();

        const rHub = 0.085 * S;
        const hubHalfW = halfW * 1.48;
        const hubGeo = makeLatheProfile([
            [0, -hubHalfW],
            [rHub * 0.68, -hubHalfW],
            [rHub, -hubHalfW * 0.48],
            [rHub, hubHalfW * 0.48],
            [rHub * 0.68, hubHalfW],
            [0, hubHalfW]
        ], lodSeg(14, 10));
        hubGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${prefix}_hub`, hubGeo, matWheelWood));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, hubHalfW * 0.92],
            [rHub * 0.56, hubHalfW * 0.92],
            [rHub * 0.52, hubHalfW * 1.24],
            [rHub * 0.28, hubHalfW * 1.34],
            [0, hubHalfW * 1.34]
        ], lodSeg(12, 8));
        capGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${prefix}_hubcap`, capGeo, matWheelBrass));
        capGeo.dispose();

        const rSpokeBase = 0.022 * S;
        const rSpokeTip = 0.015 * S;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const cy = Math.cos(ang);
            const sz = Math.sin(ang);
            makeStrutBetween(
                `${prefix}_spoke_${i}`,
                [0, cy * (rHub * 0.55), sz * (rHub * 0.55)],
                [0, cy * (rInnerFelloe + 0.022 * S), sz * (rInnerFelloe + 0.022 * S)],
                [rSpokeBase, rSpokeTip],
                matWheelWood,
                { embed: 0.008 * S, radialSeg: 6, parent: wGroup }
            );
        }
        parent.add(wGroup);
        return wGroup;
    }

    function buildLantern(prefix, parent, pos) {
        const lGrp = makeGroup(`${prefix}_grp`);
        lGrp.position.set(pos[0], pos[1], pos[2]);
        const rBase = 0.068 * S;
        const bodyH = 0.16 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [rBase * 0.92, 0], [rBase * 1.05, 0.024 * S],
            [rBase * 0.72, 0.042 * S], [0, 0.042 * S]
        ], 10);
        const botCap = makeMesh(`${prefix}_base`, capGeo, matBrass);
        botCap.position.set(0, -bodyH * 0.5 - 0.02 * S, 0);
        lGrp.add(botCap);
        capGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0, 0], [rBase * 1.08, 0], [rBase * 0.86, 0.048 * S],
            [rBase * 0.36, 0.088 * S], [rBase * 0.36, 0.115 * S], [0, 0.115 * S]
        ], 10);
        const topHood = makeMesh(`${prefix}_hood`, hoodGeo, matBrass);
        topHood.position.set(0, bodyH * 0.5 - 0.005 * S, 0);
        lGrp.add(topHood);
        hoodGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -bodyH * 0.5], [rBase * 0.78, -bodyH * 0.48],
            [rBase * 0.84, 0], [rBase * 0.78, bodyH * 0.48], [0, bodyH * 0.5]
        ], 10);
        const glass = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
        lGrp.add(glass);
        glassGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, -bodyH * 0.24], [rBase * 0.36, -bodyH * 0.16],
            [rBase * 0.32, bodyH * 0.18], [0, bodyH * 0.32]
        ], 8);
        const core = makeMesh(`${prefix}_core`, coreGeo, matLight, false);
        lGrp.add(core);
        coreGeo.dispose();

        parent.add(lGrp);
        return lGrp;
    }

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Undercarriage: longitudinal sill beams, reach pole, axles, bolsters, leaf springs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`chassis_sill_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, L.bedL * 0.96, 0.014 * S, 2, 2.4)), matDarkWood);
        sill.position.set(sgn * (L.bedHalfW - 0.12 * S), L.bedFloorY - 0.065 * S, 0);
        chassisPivot.add(sill);
    }
    const reachPole = makeMesh('undercarriage_reach_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.frontAxleZ - L.rearAxleZ + 0.36 * S, 0.014 * S, 2, 2.4)), matDarkWood);
    reachPole.position.set(0, L.rWheelRear + 0.02 * S, 0);
    chassisPivot.add(reachPole);

    const axleSpecs = [
        ['f', L.frontAxleZ, L.rWheelFront, true],
        ['r', L.rearAxleZ, L.rWheelRear, false]
    ];
    for (const [axleTag, zPos, rWheel, canSteer] of axleSpecs) {
        const axleBeam = makeMesh(`axle_beam_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.92, 0.095 * S, 0.105 * S, 0.016 * S, 2, 2.4)), matDarkWood);
        axleBeam.position.set(0, rWheel, zPos);
        chassisPivot.add(axleBeam);

        const bolsterH = Math.max(0.08 * S, (L.bedFloorY - 0.10 * S) - (rWheel + 0.04 * S));
        const bolster = makeMesh(`axle_bolster_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, bolsterH + 0.04 * S, 0.13 * S, 0.018 * S, 2, 2.4)), matDarkWood);
        bolster.position.set(0, rWheel + 0.04 * S + bolsterH * 0.5, zPos);
        chassisPivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const springPts = [
                [sgn * (L.bedHalfW - 0.12 * S), L.bedFloorY - 0.09 * S, zPos - 0.28 * S],
                [sgn * (L.bedHalfW - 0.12 * S), rWheel + 0.05 * S, zPos],
                [sgn * (L.bedHalfW - 0.12 * S), L.bedFloorY - 0.09 * S, zPos + 0.28 * S]
            ];
            const springGeo = makeTaperedTube(springPts, 0.026 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matIron));
            springGeo.dispose();

            const axleCap = makeMesh(`axle_strap_${axleTag}${side}`, makeRoundedBox(0.06 * S, 0.12 * S, 0.13 * S, 0.01 * S, 1, 2.5), matIron);
            axleCap.position.set(sgn * (L.bedHalfW - 0.12 * S), rWheel + 0.01 * S, zPos);
            chassisPivot.add(axleCap);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot, rWheel, L.wheelW, canSteer ? 10 : 12);
        }
    }

    // Front Hitch Tongue & Doubletree Yoke
    const hitchTonguePivot = markNamedPart(mountPivotAtLocal('hitch_tongue_pivot', chassisPivot, [0, L.rWheelFront + 0.06 * S, L.frontAxleZ + 0.06 * S], {
        role: 'hitch_pivot', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 25], y: [-35, 35] }
    }));
    const tongueGeo = makeTaperedTube([[0, 0, -0.04 * S], [0, 0.04 * S, L.tongueLen * 0.55], [0, 0.10 * S, L.tongueLen]], [0.048 * S, 0.038 * S, 0.030 * S], 10, 8, { profile: 'rect', aspect: 1.0, normalHint: [0, 1, 0] });
    hitchTonguePivot.add(markNamedPart(makeMesh('hitch_tongue_beam', tongueGeo, matDarkWood)));
    tongueGeo.dispose();

    const doubletree = makeMesh('hitch_doubletree', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.065 * S, 0.095 * S, 0.014 * S, 2, 2.5)), matWood);
    doubletree.position.set(0, 0.075 * S, 0.52 * S);
    hitchTonguePivot.add(doubletree);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const single = makeMesh(`hitch_singletree_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matWood);
        single.position.set(sgn * 0.44 * S, 0.075 * S, 0.62 * S);
        const strap = makeMesh(`hitch_strap_${tag}`, makeRoundedBox(0.055 * S, 0.078 * S, 0.12 * S, 0.008 * S, 1, 2.5), matIron);
        strap.position.set(sgn * 0.44 * S, 0.075 * S, 0.57 * S);
        hitchTonguePivot.add(single, strap);
    }
    const hitchRingGeo = new THREE.TorusGeometry(0.045 * S, 0.012 * S, 6, 12);
    const hitchRing = makeMesh('hitch_tip_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, 0.10 * S, L.tongueLen + 0.025 * S);
    hitchTonguePivot.add(hitchRing);
    hitchRingGeo.dispose();

    // Wagon Box: Floor, Sideboards, Ribs, Corner Brackets, Front Bulkhead & Driver Bench
    const bedFloor = markNamedPart(makeMesh('wagon_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.075 * S, L.bedL, 0.015 * S, 2, 2.4)), matWood));
    bedFloor.position.set(0, L.bedFloorY, 0);
    chassisPivot.add(bedFloor);

    const signboardMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`wagon_sideboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.plankT, L.bedH, L.bedL, 0.014 * S, 2, 2.4)), matWood);
        sideWall.position.set(sgn * (L.bedHalfW - L.plankT * 0.5), L.bedFloorY + L.bedH * 0.5, 0);
        chassisPivot.add(sideWall);

        const capRail = makeMesh(`wagon_top_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.plankT * 1.48, 0.055 * S, L.bedL + 0.04 * S, 0.012 * S, 2, 2.5)), matDarkWood);
        capRail.position.set(sgn * (L.bedHalfW - L.plankT * 0.36), L.bedTopY + 0.02 * S, 0);
        chassisPivot.add(capRail);

        const ribCount = 5;
        for (let i = 0; i < ribCount; i++) {
            const rz = -L.bedHalfL + 0.14 * S + (i / (ribCount - 1)) * (L.bedL - 0.28 * S);
            const rib = makeMesh(`side_rib_${tag}_${i}`, makeRoundedBox(0.036 * S, L.bedH + 0.03 * S, 0.068 * S, 0.008 * S, 1, 2.5), matDarkWood);
            rib.position.set(sgn * (L.bedHalfW + 0.014 * S), L.bedFloorY + L.bedH * 0.5, rz);
            chassisPivot.add(rib);
        }

        const signBoard = makeMesh(`wagon_signboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.72 * S, 0.008 * S, 1, 2.6)), matDarkWood);
        signBoard.position.set(sgn * (L.bedHalfW + 0.034 * S), L.bedTopY - 0.16 * S, L.bedHalfL * 0.30);
        chassisPivot.add(signBoard);
        signboardMeshes[tag] = signBoard;
        mountSurfaceDecal(`decal_trail_crest_${tag}`, signBoard, matCrestDecal, [0.66 * S, 0.19 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        for (const zEnd of [-1, 1]) {
            const bracket = makeMesh(`corner_bracket_${tag}_${zEnd > 0 ? 'f' : 'r'}`, makeRoundedBox(0.075 * S, L.bedH * 0.92, 0.085 * S, 0.010 * S, 1, 2.5), matIron);
            bracket.position.set(sgn * (L.bedHalfW - 0.012 * S), L.bedFloorY + L.bedH * 0.48, zEnd * (L.bedHalfL - 0.018 * S));
            chassisPivot.add(bracket);
        }

        // Iron mounting step stirrup near driver seat
        const stirrup = makeMesh(`driver_step_${tag}`, makeRecessedPanel(0.10 * S, 0.16 * S, 0.18 * S, 0.022 * S, 0.06 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matIron);
        stirrup.position.set(sgn * (L.bedHalfW + 0.035 * S), L.bedFloorY - 0.08 * S, L.bedHalfL - 0.22 * S);
        chassisPivot.add(stirrup);
    }

    const frontWall = makeMesh('wagon_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.plankT * 1.4, L.bedH, L.plankT, 0.014 * S, 2, 2.4)), matWood);
    frontWall.position.set(0, L.bedFloorY + L.bedH * 0.5, L.bedHalfL - L.plankT * 0.5);
    chassisPivot.add(frontWall);

    // Driver Bench Seat, Backrest & Slanted Footboard
    const benchPlank = markNamedPart(makeMesh('driver_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, 0.072 * S, 0.38 * S, 0.016 * S, 2, 2.5)), matDarkWood));
    benchPlank.position.set(0, L.benchSeatY, L.benchZ);
    const benchCushion = makeMesh('driver_bench_cushion', makeRoundedBox(L.bedW - 0.22 * S, 0.058 * S, 0.30 * S, 0.022 * S, 2, 2.3), matLeather);
    benchCushion.position.set(0, L.benchSeatY + 0.052 * S, L.benchZ);
    const benchBack = makeMesh('driver_bench_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.14 * S, 0.14 * S, 0.055 * S, 0.014 * S, 2, 2.5)), matDarkWood);
    benchBack.position.set(0, L.benchSeatY + 0.24 * S, L.benchZ - 0.18 * S);
    chassisPivot.add(benchPlank, benchCushion, benchBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bench_post_${tag}`, [sgn * (L.bedHalfW - 0.18 * S), L.benchSeatY + 0.02 * S, L.benchZ - 0.18 * S], [sgn * (L.bedHalfW - 0.18 * S), L.benchSeatY + 0.28 * S, L.benchZ - 0.18 * S], 0.018 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`bench_arm_${tag}`, [sgn * (L.bedHalfW - 0.14 * S), L.benchSeatY + 0.02 * S, L.benchZ + 0.14 * S], [sgn * (L.bedHalfW - 0.14 * S), L.benchSeatY + 0.20 * S, L.benchZ - 0.16 * S], 0.016 * S, matIron, { parent: chassisPivot });
    }

    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.12 * S, 0.052 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matDarkWood);
    footboard.position.set(0, L.bedFloorY + 0.16 * S, L.bedHalfL + 0.14 * S);
    footboard.rotation.x = -0.34;
    chassisPivot.add(footboard);

    // Articulated Rear Tailgate (opens outward/downward around -X)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.03 * S, -L.bedHalfL + L.plankT * 0.45], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: tailgateOpen
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateOpen * (Math.PI * 0.52), 0, 0] });
    const tailgatePanel = makeMesh('wagon_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.plankT * 2.1, L.bedH - 0.04 * S, L.plankT, 0.012 * S, 2, 2.4)), matWood);
    tailgatePanel.position.set(0, (L.bedH - 0.04 * S) * 0.5, 0);
    tailgateOffset.add(tailgatePanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeStrap = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.055 * S, L.bedH * 0.72, 0.024 * S, 0.006 * S, 1, 2.6), matIron);
        hingeStrap.position.set(sgn * (L.bedHalfW - 0.24 * S), L.bedH * 0.38, -L.plankT * 0.52);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.068 * S, 0.058 * S, 0.032 * S, 0.008 * S, 1, 2.6), matBrass);
        latch.position.set(sgn * (L.bedHalfW - 0.12 * S), L.bedH - 0.12 * S, -L.plankT * 0.52);
        tailgateOffset.add(hingeStrap, latch);
    }

    // Interior Cargo (Supply Crates, Canvas Grain Sacks & Chest for Back-3/4 & Top-Down Detail)
    const crateA = makeMesh('cargo_crate_a', makeRecessedPanel(0.52 * S, 0.44 * S, 0.54 * S, 0.045 * S, 0.025 * S, 0.01 * S, { upAxis: '+y' }), matWood);
    crateA.position.set(0.28 * S, L.bedFloorY + 0.25 * S, -L.bedHalfL + 0.48 * S);
    crateA.rotation.y = (rand() - 0.5) * 0.08;
    const crateB = makeMesh('cargo_crate_b', makeRecessedPanel(0.46 * S, 0.38 * S, 0.48 * S, 0.04 * S, 0.022 * S, 0.01 * S, { upAxis: '+y' }), matDarkWood);
    crateB.position.set(-0.30 * S, L.bedFloorY + 0.22 * S, -L.bedHalfL + 0.52 * S);
    crateB.rotation.y = (rand() - 0.5) * 0.10;
    const chest = makeMesh('cargo_travel_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.46 * S, 0.028 * S, 2, 2.4)), matLeather);
    chest.position.set(0, L.bedFloorY + 0.24 * S, 0.12 * S);
    const chestClasp = makeMesh('cargo_chest_clasp', makeRoundedBox(0.10 * S, 0.12 * S, 0.035 * S, 0.008 * S, 1, 2.5), matBrass);
    chestClasp.position.set(0, L.bedFloorY + 0.28 * S, -0.12 * S);
    const sackA = makeMesh('cargo_grain_sack_a', makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.32, seed: 11 }), matRope);
    sackA.position.set(-0.22 * S, L.bedFloorY + 0.22 * S, -0.34 * S);
    const sackB = makeMesh('cargo_grain_sack_b', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.10, scaleY: 0.68, scaleZ: 1.24, seed: 23 }), matCanvas);
    sackB.position.set(0.24 * S, L.bedFloorY + 0.52 * S, -L.bedHalfL + 0.48 * S);
    chassisPivot.add(crateA, crateB, chest, chestClasp, sackA, sackB);

    // Hero Asymmetry: Left-Side Oak Water Barrel + Right-Side Trail Toolbox & Hanging Lantern
    const rBarrel = 0.20 * S;
    const barrelLen = 0.54 * S;
    const barrelX = L.bedHalfW + rBarrel + 0.025 * S;
    const barrelY = L.bedFloorY + 0.26 * S;
    const barrelZ = -L.bedHalfL * 0.34;
    const barrelGeo = makeLatheProfile([
        [0, -barrelLen * 0.5], [rBarrel * 0.80, -barrelLen * 0.5],
        [rBarrel * 0.96, -barrelLen * 0.24], [rBarrel, 0],
        [rBarrel * 0.96, barrelLen * 0.24], [rBarrel * 0.80, barrelLen * 0.5], [0, barrelLen * 0.5]
    ], lodSeg(16, 10));
    barrelGeo.rotateX(Math.PI * 0.5);
    const waterBarrel = markNamedPart(makeMesh('side_water_barrel', barrelGeo, matWood));
    waterBarrel.position.set(barrelX, barrelY, barrelZ);
    chassisPivot.add(waterBarrel);
    barrelGeo.dispose();

    for (const zOff of [-0.16 * S, 0.16 * S]) {
        const hoopGeo = new THREE.TorusGeometry(rBarrel * 0.97, 0.014 * S, 6, 14);
        const hoop = makeMesh(`barrel_hoop_${zOff > 0 ? 'f' : 'r'}`, hoopGeo, matIron);
        hoop.position.set(barrelX, barrelY, barrelZ + zOff);
        chassisPivot.add(hoop);
        hoopGeo.dispose();

        const cradle = makeMesh(`barrel_cradle_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(rBarrel * 1.45, 0.055 * S, 0.065 * S, 0.008 * S, 1, 2.5), matDarkWood);
        cradle.position.set(L.bedHalfW + rBarrel * 0.55, barrelY - rBarrel * 0.82, barrelZ + zOff);
        chassisPivot.add(cradle);
    }
    const spigot = makeMesh('barrel_spigot', makeRoundedBox(0.036 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.5), matBrass);
    spigot.position.set(barrelX, barrelY - 0.04 * S, barrelZ - barrelLen * 0.5 - 0.035 * S);
    chassisPivot.add(spigot);

    // Right-Side Mounted Trail Toolbox + Hanging Side Lantern
    const toolBox = markNamedPart(makeMesh('side_trail_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.62 * S, 0.018 * S, 2, 2.5)), matDarkWood));
    toolBox.position.set(-(L.bedHalfW + 0.13 * S), L.bedFloorY + 0.24 * S, -L.bedHalfL * 0.34);
    const toolStrapF = makeMesh('toolbox_strap_f', makeRoundedBox(0.255 * S, 0.275 * S, 0.042 * S, 0.006 * S, 1, 2.5), matIron);
    toolStrapF.position.set(-(L.bedHalfW + 0.13 * S), L.bedFloorY + 0.24 * S, -L.bedHalfL * 0.34 + 0.18 * S);
    const toolStrapR = makeMesh('toolbox_strap_r', makeRoundedBox(0.255 * S, 0.275 * S, 0.042 * S, 0.006 * S, 1, 2.5), matIron);
    toolStrapR.position.set(-(L.bedHalfW + 0.13 * S), L.bedFloorY + 0.24 * S, -L.bedHalfL * 0.34 - 0.18 * S);
    chassisPivot.add(toolBox, toolStrapF, toolStrapR);

    // Front Carriage Lanterns + Right-Rear Camp Lantern + Front-Left Coiled Rope
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lX = sgn * (L.bedHalfW + 0.11 * S);
        const lY = L.bedTopY + 0.14 * S;
        const lZ = L.bedHalfL - 0.04 * S;
        makeStrutBetween(`lantern_arm_f${tag}`, [sgn * (L.bedHalfW - 0.02 * S), L.bedTopY - 0.04 * S, lZ], [lX, lY + 0.09 * S, lZ], 0.015 * S, matIron, { parent: chassisPivot });
        buildLantern(`lantern_f${tag}`, chassisPivot, [lX, lY, lZ]);
    }
    const sideLanternX = -(L.bedHalfW + 0.14 * S);
    const sideLanternY = L.bedTopY - 0.04 * S;
    const sideLanternZ = -L.bedHalfL + 0.24 * S;
    makeStrutBetween('lantern_arm_side', [-(L.bedHalfW - 0.02 * S), L.bedTopY + 0.02 * S, sideLanternZ], [sideLanternX, sideLanternY + 0.11 * S, sideLanternZ], 0.014 * S, matIron, { parent: chassisPivot });
    buildLantern('lantern_side', chassisPivot, [sideLanternX, sideLanternY, sideLanternZ]);

    const ropeCoilGeo = new THREE.TorusGeometry(0.11 * S, 0.026 * S, 6, 14);
    ropeCoilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('front_coiled_rope', ropeCoilGeo, matRope);
    ropeCoil.position.set(L.bedHalfW + 0.042 * S, L.bedTopY - 0.20 * S, L.bedHalfL - 0.22 * S);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    // Optional Prairie-Schooner Ribbed Canvas Canopy (Structure Knob)
    if (L.hasCanvasCanopy) {
        const canopyZStart = -L.bedHalfL - 0.16 * S;
        const canopyZEnd = L.bedHalfL + 0.14 * S;
        const canopySpanZ = canopyZEnd - canopyZStart;

        const archPts = [];
        const arcSegs = 12;
        const wallT = 0.022 * S;
        const baseHalfW = L.bedHalfW + 0.018 * S;
        const riseY = 0.36 * S;
        const archR = L.canopyArchH - riseY;
        for (let i = 0; i <= arcSegs; i++) {
            const ang = (i / arcSegs) * Math.PI;
            const px = Math.cos(ang) * baseHalfW;
            const py = riseY + Math.sin(ang) * archR;
            archPts.push([px, py]);
        }
        const archProfile = [];
        archProfile.push([baseHalfW + wallT, -0.02 * S]);
        for (let i = 0; i <= arcSegs; i++) {
            const ang = (i / arcSegs) * Math.PI;
            archProfile.push([Math.cos(ang) * (baseHalfW + wallT), riseY + Math.sin(ang) * (archR + wallT)]);
        }
        archProfile.push([-(baseHalfW + wallT), -0.02 * S]);
        archProfile.push([-(baseHalfW - wallT * 0.35), -0.02 * S]);
        for (let i = arcSegs; i >= 0; i--) {
            const ang = (i / arcSegs) * Math.PI;
            archProfile.push([Math.cos(ang) * (baseHalfW - wallT * 0.35), riseY + Math.sin(ang) * (archR - wallT * 0.35)]);
        }
        archProfile.push([baseHalfW - wallT * 0.35, -0.02 * S]);

        const canopyPath = [];
        const canopyStations = [];
        const stationCount = 9;
        for (let i = 0; i < stationCount; i++) {
            const t = i / (stationCount - 1);
            const z = canopyZStart + t * canopySpanZ;
            const conestogaFlare = 1.0 + 0.075 * Math.pow((t - 0.5) * 2, 2);
            const scallop = 1.0 - 0.022 * Math.abs(Math.sin(t * Math.PI * 4));
            canopyPath.push([0, L.bedTopY, z]);
            canopyStations.push({
                t,
                profile: archProfile,
                scaleX: conestogaFlare * scallop,
                scaleY: conestogaFlare * scallop
            });
        }
        const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: lodSeg(22, 14),
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: false
        });
        chassisPivot.add(markNamedPart(makeMesh('wagon_canvas_canopy', canopyGeo, matCanvas)));
        canopyGeo.dispose();

        // Decorative painted trim bands near front & rear canvas brows
        for (const [bTag, tPos] of [['front', 0.86], ['rear', 0.14]]) {
            const zBand = canopyZStart + tPos * canopySpanZ;
            const bandPts = archPts.map(([px, py]) => [px * 1.038, L.bedTopY + py * 1.038, zBand]);
            const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 16, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] });
            chassisPivot.add(makeMesh(`canopy_stripe_${bTag}`, bandGeo, matStripe));
            bandGeo.dispose();
        }

        // 5 Bent Hickory Support Hoops tucked beneath the canvas
        const hoopCount = 5;
        for (let h = 0; h < hoopCount; h++) {
            const t = h / (hoopCount - 1);
            const hz = -L.bedHalfL + 0.08 * S + t * (L.bedL - 0.16 * S);
            const hoopPts = [
                [L.bedHalfW - 0.04 * S, L.bedTopY - 0.04 * S, hz],
                ...archPts.map(([px, py]) => [px * 0.94, L.bedTopY + py * 0.95, hz]),
                [-(L.bedHalfW - 0.04 * S), L.bedTopY - 0.04 * S, hz]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.022 * S, 14, 6, { profile: 'round', normalHint: [0, 0, 1] });
            chassisPivot.add(makeMesh(`canopy_wood_hoop_${h}`, hoopGeo, matDarkWood));
            hoopGeo.dispose();
        }

        // Leather Tie-Down Straps anchoring canvas hem to sideboard cleats
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 3; k++) {
                const kz = -L.bedHalfL * 0.68 + k * (L.bedHalfL * 0.68);
                makeStrutBetween(
                    `canopy_tie_${tag}_${k}`,
                    [sgn * (L.bedHalfW + 0.026 * S), L.bedTopY + 0.04 * S, kz],
                    [sgn * (L.bedHalfW + 0.022 * S), L.bedTopY - 0.12 * S, kz],
                    0.012 * S,
                    matLeather,
                    { embed: 0.01 * S, radialSeg: 5, parent: chassisPivot }
                );
            }
        }
    }

    // Strongly-Bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.benchSeatY + 0.09 * S, L.benchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('hitch_anchor', hitchTonguePivot, [0, 0.10 * S, L.tongueLen + 0.04 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0.25 * S, L.bedFloorY + 0.06 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.25 * S, L.bedFloorY + 0.06 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hitchTonguePivot, { name: 'col_wagon_hitch', type: 'box', parentNode: hitchTonguePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
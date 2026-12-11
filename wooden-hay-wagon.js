// Asset: wooden_hay_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Rustic four-wheeled wooden hay wagon with spoked iron-rimmed wheels, slatted racks,
// hinged tailgate, articulated front hitch, hanging brass lantern, and modular hay/canopy loads.

export const meta = {
    id: 'wooden_hay_wagon',
    name: 'Wooden Hay Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['vehicle', 'wagon', 'farm', 'wooden', 'hay', 'medieval', 'rustic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_oak', options: ['harvest_oak', 'weathered_pine', 'barn_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.1, min: 2.6, max: 3.6, step: 0.25 },
        hayLoad: { type: 'select', group: 'structure', default: 'full', options: ['empty', 'full', 'covered'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Oak Full', values: { colorway: 'harvest_oak', accentColor: '', bedLength: 3.1, hayLoad: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Cart', values: { colorway: 'weathered_pine', accentColor: '', bedLength: 2.6, hayLoad: 'empty', openAmount: 0.25, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Barn Wagon', values: { colorway: 'barn_crimson', accentColor: '#FF9E2C', bedLength: 3.6, hayLoad: 'full', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Lantern Night Run', values: { colorway: 'weathered_pine', accentColor: '#FF9E2C', bedLength: 2.85, hayLoad: 'full', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Covered Prairie Wagon', values: { colorway: 'harvest_oak', accentColor: '#D4A24C', bedLength: 3.35, hayLoad: 'covered', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['timber_farm_barn', 'draft_work_horse', 'wooden_wheelbarrow', 'golden_hay_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_oak', 'weathered_pine', 'barn_crimson'], 'harvest_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.6, 3.6, 3.1);
    const hayLoad = pick(options.hayLoad, ['empty', 'full', 'covered'], 'full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hayLoad, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harvest_oak: { wood: '#9C6B3F', darkWood: '#6B4423', iron: '#3A414A', brass: '#D4A24C', canvas: '#F2E8D5', hay: '#E4BA5A', flame: '#FF9E2C' },
        weathered_pine: { wood: '#877662', darkWood: '#574B3E', iron: '#363C44', brass: '#C49648', canvas: '#E5DCCB', hay: '#D9B154', flame: '#FF9E2C' },
        barn_crimson: { wood: '#A43B3B', darkWood: '#5E3822', iron: '#30363E', brass: '#DFAC4E', canvas: '#F5EFE2', hay: '#E8C05E', flame: '#FFB03B' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_oak;
    const flameHex = resolveHex(accentColor, pal.flame);

    const bedL = bedLength * S;
    const bedW = 1.42 * S;
    const rWheel = 0.44 * S;
    const wheelW = 0.11 * S;
    const bedFloorY = 0.68 * S;
    const railH = 0.58 * S;

    const L = strictLayout({
        S,
        bedL,
        bedW,
        bedHalfL: bedL * 0.5,
        bedHalfW: bedW * 0.5,
        rWheel,
        wheelW,
        rHub: 0.088 * S,
        axleY: rWheel,
        frontAxleZ: bedL * 0.31,
        rearAxleZ: -bedL * 0.31,
        trackHalfW: bedW * 0.5 + wheelW * 0.5 + 0.12 * S,
        bedFloorY,
        railH,
        bedTopY: bedFloorY + railH,
        benchY: bedFloorY + 0.34 * S,
        benchZ: bedL * 0.5 - 0.18 * S,
        frameHalfW: 0.42 * S,
        frameY: bedFloorY - 0.055 * S,
        hitchY: rWheel + 0.08 * S,
        hitchZ: bedL * 0.31 + 0.10 * S
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoBottom: 0.68 });
    const matWoodDark = makeMat('mat_wagon_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.04, microKind: 'wood', aoBottom: 0.62 });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matIronTire = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matHay = makeMat('mat_wagon_hay', 'primary_surface', { color: pal.hay, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket', aoBottom: 0.66 });
    const matHayTwine = makeMat('mat_wagon_twine', 'secondary_trim', { color: '#9E7432', roughness: 0.92, metalness: 0.0, microKind: 'woven_basket' });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_wagon_leather', 'cloth_accent', { color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFE8B6', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_wagon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B2E18';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.strokeStyle = '#F2CF78';
        ctx.lineWidth = 6;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sgn * 10, h * 0.72);
            ctx.quadraticCurveTo(w * 0.5 + sgn * 85, h * 0.50, w * 0.5 + sgn * 135, h * 0.32);
            ctx.stroke();
            for (let k = 0; k < 4; k++) {
                const px = w * 0.5 + sgn * (48 + k * 24);
                const py = h * 0.60 - k * 18;
                ctx.fillStyle = '#F2CF78';
                ctx.beginPath();
                ctx.ellipse(px, py - 10, 12, 6, sgn * -0.45, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = '#FFF4D6';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARVEST', w * 0.5, h * 0.50, w - 96);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
        const fx = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_hay) matByName.mat_wagon_hay.color.set(p.hay);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(fx);
            setDayEmissive(matByName.mat_lantern_flame, fx, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, fx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage: longitudinal frame sills, bolster beams, axles, leaf springs, reach pole
    for (const sgn of [-1, 1]) {
        const sill = makeMesh(`chassis_sill_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, L.bedL * 0.94, 0.014 * S, 2, 2.4)), matWoodDark);
        sill.position.set(sgn * L.frameHalfW, L.frameY, 0);
        chassisPivot.add(sill);
    }
    const reachPole = makeMesh('chassis_reach_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.075 * S, L.frontAxleZ - L.rearAxleZ + 0.18 * S, 0.012 * S, 2, 2.4)), matWoodDark);
    reachPole.position.set(0, L.axleY + 0.055 * S, 0);
    chassisPivot.add(reachPole);

    for (const [aTag, zPos] of [['front', L.frontAxleZ], ['rear', L.rearAxleZ]]) {
        const axleBeam = makeMesh(`axle_beam_${aTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.86, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.4)), matWoodDark);
        axleBeam.position.set(0, L.axleY, zPos);
        const bolster = makeMesh(`axle_bolster_${aTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.09 * S, 0.11 * S, 0.014 * S, 2, 2.4)), matWoodDark);
        bolster.position.set(0, L.frameY - 0.02 * S, zPos);
        chassisPivot.add(axleBeam, bolster);

        makeStrutBetween(`axle_spindle_${aTag}`, [-L.trackHalfW - 0.02 * S, L.axleY, zPos], [L.trackHalfW + 0.02 * S, L.axleY, zPos], 0.032 * S, matIron, { parent: chassisPivot });

        for (const sgn of [-1, 1]) {
            const springPts = [
                [sgn * L.frameHalfW, L.frameY - 0.01 * S, zPos - 0.28 * S],
                [sgn * L.frameHalfW, L.axleY + 0.04 * S, zPos],
                [sgn * L.frameHalfW, L.frameY - 0.01 * S, zPos + 0.28 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.022 * S, 0.028 * S, 0.022 * S], 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${aTag}_${sgn > 0 ? 'l' : 'r'}`, springGeo, matIron));
            springGeo.dispose();

            const braceTargetZ = aTag === 'front' ? zPos - 0.34 * S : zPos + 0.34 * S;
            makeStrutBetween(`sway_brace_${aTag}_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.frameHalfW, L.axleY + 0.02 * S, zPos], [0, L.axleY + 0.055 * S, braceTargetZ], 0.018 * S, matIron, { parent: chassisPivot });
        }
    }

    // 2. Four Spoked Wooden Wheels (radial_x AO, watertight lathe rims & hubs, 8 spokes each)
    const wheelSeg = lodSeg(20, 14);
    const rFelloeOut = L.rWheel - 0.015 * S;
    const rFelloeIn = L.rWheel - 0.072 * S;
    const halfTireW = L.wheelW * 0.47;
    const halfFelloeW = L.wheelW * 0.50;

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.82],
        [L.rHub * 0.66, -L.wheelW * 0.82],
        [L.rHub * 0.96, -L.wheelW * 0.44],
        [L.rHub, 0],
        [L.rHub * 0.96, L.wheelW * 0.44],
        [L.rHub * 0.68, L.wheelW * 0.84],
        [0, L.wheelW * 0.84]
    ], lodSeg(14, 10));
    hubGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeIn, -halfFelloeW],
        [rFelloeOut, -halfFelloeW],
        [rFelloeOut, halfFelloeW],
        [rFelloeIn, halfFelloeW],
        [rFelloeIn, -halfFelloeW]
    ], wheelSeg);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const ironTireGeo = makeLatheProfile([
        [rFelloeOut - 0.004 * S, -halfTireW],
        [L.rWheel, -halfTireW],
        [L.rWheel, halfTireW],
        [rFelloeOut - 0.004 * S, halfTireW],
        [rFelloeOut - 0.004 * S, -halfTireW]
    ], wheelSeg);
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const hubBandGeo = makeLatheProfile([
        [L.rHub * 0.64, L.wheelW * 0.58],
        [L.rHub * 0.84, L.wheelW * 0.58],
        [L.rHub * 0.78, L.wheelW * 0.90],
        [0, L.wheelW * 0.90],
        [0, L.wheelW * 0.58]
    ], 10);
    hubBandGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = rFelloeIn - L.rHub * 0.72 + 0.03 * S;
    const spokeGeo = makeRoundedBox(0.032 * S, spokeLen, 0.038 * S, 0.007 * S, 1, 2.2);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matIronTire)
            );
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubBandGeo, matIronTire);
            if (sgn < 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            const spokeCount = 8;
            const spokeMidR = L.rHub * 0.78 + spokeLen * 0.47;
            for (let i = 0; i < spokeCount; i++) {
                const ang = (i / spokeCount) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${i}`, spokeGeo, matWheelWood);
                sp.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
                sp.rotation.x = ang;
                wPivot.add(sp);
            }
        }
    }
    hubGeo.dispose();
    felloeGeo.dispose();
    ironTireGeo.dispose();
    hubBandGeo.dispose();
    spokeGeo.dispose();

    // 3. Slatted Wooden Bed Floor, Front Headboard, Flared Side Hay Racks & Farm Crest Decals
    const plankCount = 5;
    const plankW = (L.bedW - 0.04 * S) / plankCount - 0.008 * S;
    for (let i = 0; i < plankCount; i++) {
        const px = -L.bedHalfW + 0.02 * S + (i + 0.5) * ((L.bedW - 0.04 * S) / plankCount);
        const plank = makeMesh(`bed_plank_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.052 * S, L.bedL, 0.009 * S, 1, 2.4)), i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.bedFloorY + 0.022 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }

    // Front headboard
    const hbZ = L.bedHalfL - 0.032 * S;
    for (let r = 0; r < 3; r++) {
        const hbPlank = makeMesh(`headboard_plank_${r}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.145 * S, 0.048 * S, 0.009 * S, 1, 2.4)), matWood);
        hbPlank.position.set(0, L.bedFloorY + 0.12 * S + r * 0.165 * S, hbZ);
        chassisPivot.add(hbPlank);
    }
    const hbCap = makeMesh('headboard_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, 0.062 * S, 0.072 * S, 0.012 * S, 2, 2.4)), matWoodDark);
    hbCap.position.set(0, L.bedTopY - 0.01 * S, hbZ);
    chassisPivot.add(hbCap);

    // Side racks with 4 vertical stakes & 3 flared horizontal slats + brass crest plaques
    const stakeCount = 4;
    const flareRad = 0.065;
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 6, 5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rackGrp = makeGroup(`side_rack_${tag}`);
        rackGrp.position.set(sgn * (L.bedHalfW - 0.025 * S), L.bedFloorY + 0.02 * S, 0);
        rackGrp.rotation.z = -sgn * flareRad;
        chassisPivot.add(rackGrp);

        for (let k = 0; k < stakeCount; k++) {
            const zK = -L.bedHalfL + 0.10 * S + (k / (stakeCount - 1)) * (L.bedL - 0.20 * S);
            const stake = makeMesh(`side_stake_${tag}_${k}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.railH + 0.04 * S, 0.064 * S, 0.010 * S, 1, 2.3)), matWoodDark);
            stake.position.set(0, (L.railH + 0.02 * S) * 0.5, zK);
            rackGrp.add(stake);

            const strap = makeMesh(`stake_bracket_${tag}_${k}`, makeRoundedBox(0.068 * S, 0.08 * S, 0.076 * S, 0.008 * S, 1, 2.4), matIron);
            strap.position.set(0, 0.06 * S, zK);
            rackGrp.add(strap);
        }

        const railYs = [0.16 * S, 0.35 * S, 0.54 * S];
        for (let r = 0; r < railYs.length; r++) {
            const slat = makeMesh(`side_slat_${tag}_${r}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.115 * S, L.bedL - 0.04 * S, 0.009 * S, 1, 2.4)), r === 2 ? matWoodDark : matWood);
            slat.position.set(sgn * 0.028 * S, railYs[r], 0);
            rackGrp.add(slat);
        }

        const plaque = makeMesh(`side_crest_plaque_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.26 * S, 0.58 * S, 0.009 * S, 2, 2.4)), matWoodDark);
        plaque.position.set(sgn * 0.056 * S, 0.34 * S, -0.06 * S);
        rackGrp.add(plaque);
        mountSurfaceDecal(`wagon_crest_decal_${tag}`, plaque, matCrest, [0.50 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: rackGrp
        });

        for (const rz of [-L.bedHalfL + 0.10 * S, L.bedHalfL - 0.10 * S]) {
            const rv = makeMesh(`corner_rivet_${tag}_${rz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(sgn * 0.052 * S, 0.54 * S, rz);
            rackGrp.add(rv);
        }
    }
    rivetGeo.dispose();

    // 4. Articulated Rear Hinged Tailgate (zeroed pivot + makeOffsetGroup for openAmount)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.03 * S, -L.bedHalfL + 0.02 * S], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.45, 0, 0] });

    for (let r = 0; r < 3; r++) {
        const tgPlank = makeMesh(`tailgate_plank_${r}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.11 * S, 0.145 * S, 0.044 * S, 0.008 * S, 1, 2.4)), r === 2 ? matWoodDark : matWood);
        tgPlank.position.set(0, 0.10 * S + r * 0.165 * S, 0);
        tailgateOffset.add(tgPlank);
    }
    for (const sgn of [-1, 1]) {
        const tgBrace = makeMesh(`tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, L.railH - 0.06 * S, 0.056 * S, 0.007 * S, 1, 2.4), matIron);
        tgBrace.position.set(sgn * (L.bedHalfW - 0.24 * S), (L.railH - 0.06 * S) * 0.5 + 0.01 * S, -0.004 * S);
        const hingeKnuckle = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.07 * S, 0.052 * S, 0.065 * S, 0.010 * S, 1, 2.2), matBrass);
        hingeKnuckle.position.set(sgn * (L.bedHalfW - 0.24 * S), 0, 0);
        tailgateOffset.add(tgBrace, hingeKnuckle);
    }

    // 5. Front Driver Bench, Footboard & Articulated Draft Hitch Tongue
    const benchBoard = makeMesh('driver_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, 0.068 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    benchBoard.position.set(0, L.benchY, L.benchZ);
    const benchBack = makeMesh('driver_bench_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.18 * S, 0.052 * S, 0.012 * S, 2, 2.4)), matWood);
    benchBack.position.set(0, L.benchY + 0.24 * S, L.benchZ - 0.15 * S);
    const benchCushion = makeMesh('driver_seat_cushion', makeRoundedBox(L.bedW * 0.72, 0.068 * S, 0.26 * S, 0.022 * S, 2, 2.2), matLeather);
    benchCushion.position.set(0, L.benchY + 0.058 * S, L.benchZ + 0.01 * S);
    const footBoard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, 0.048 * S, 0.30 * S, 0.010 * S, 1, 2.4)), matWoodDark);
    footBoard.position.set(0, L.bedFloorY + 0.08 * S, L.bedHalfL + 0.13 * S);
    footBoard.rotation.x = 0.28;
    chassisPivot.add(benchBoard, benchBack, benchCushion, footBoard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bench_leg_${tag}`, [sgn * (L.bedHalfW - 0.08 * S), L.bedFloorY + 0.02 * S, L.benchZ], [sgn * (L.bedHalfW - 0.08 * S), L.benchY, L.benchZ], 0.024 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`bench_back_post_${tag}`, [sgn * (L.bedHalfW - 0.12 * S), L.benchY, L.benchZ - 0.14 * S], [sgn * (L.bedHalfW - 0.12 * S), L.benchY + 0.26 * S, L.benchZ - 0.15 * S], 0.020 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`footboard_stay_${tag}`, [sgn * 0.42 * S, L.frameY, L.bedHalfL - 0.08 * S], [sgn * 0.42 * S, L.bedFloorY + 0.09 * S, L.bedHalfL + 0.20 * S], 0.020 * S, matIron, { parent: chassisPivot });
    }

    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.hitchY, L.hitchZ], {
        role: 'draft_hitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 25], y: [-28, 28] }
    }));
    const tongueLen = 1.28 * S;
    const tonguePts = [
        [0, 0, -0.06 * S],
        [0, 0.04 * S, tongueLen * 0.55],
        [0, 0.08 * S, tongueLen]
    ];
    const tongueGeo = makeTaperedTube(tonguePts, [0.046 * S, 0.038 * S, 0.030 * S], 10, 8, { profile: 'rect', squareness: 0.6 });
    hitchPivot.add(makeMesh('hitch_tongue', tongueGeo, matWoodDark));
    tongueGeo.dispose();

    const evenerBar = makeMesh('hitch_evener_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.062 * S, 0.085 * S, 0.012 * S, 2, 2.4)), matWood);
    evenerBar.position.set(0, 0.04 * S, 0.46 * S);
    const hitchRing = makeMesh('hitch_iron_ring', new THREE.TorusGeometry(0.052 * S, 0.013 * S, 6, 12), matIron);
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(0, 0.08 * S, tongueLen + 0.03 * S);
    hitchPivot.add(evenerBar, hitchRing);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hitch_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.36 * S, 0.02 * S, 0.02 * S], [0, 0.04 * S, 0.46 * S], 0.022 * S, matIron, { parent: hitchPivot });
        const singletree = makeMesh(`hitch_singletree_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.40 * S, 0.045 * S, 0.056 * S, 0.010 * S, 1, 2.3), matWoodDark);
        singletree.position.set(sgn * 0.38 * S, 0.04 * S, 0.56 * S);
        hitchPivot.add(singletree);
    }

    // 6. Hero Asymmetry: Left-Front Hanging Brass Oil Lantern + Right-Side Banded Oak Water Cask
    const bracketBaseX = L.bedHalfW + 0.02 * S;
    const bracketBaseY = L.bedTopY - 0.08 * S;
    const bracketBaseZ = L.bedHalfL - 0.08 * S;
    const hookX = bracketBaseX + 0.14 * S;
    const hookY = bracketBaseY + 0.32 * S;
    const bracketGeo = makeTaperedTube([
        [bracketBaseX - 0.03 * S, bracketBaseY, bracketBaseZ],
        [bracketBaseX + 0.03 * S, bracketBaseY + 0.24 * S, bracketBaseZ + 0.02 * S],
        [hookX, hookY + 0.04 * S, bracketBaseZ + 0.04 * S],
        [hookX, hookY, bracketBaseZ + 0.04 * S]
    ], 0.015 * S, 10, 6);
    chassisPivot.add(makeMesh('lantern_bracket', bracketGeo, matIron));
    bracketGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [hookX, hookY, bracketBaseZ + 0.04 * S], {
        role: 'hanging_lantern', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));
    const capGeo = makeLatheProfile([[0, -0.02 * S], [0.088 * S, -0.02 * S], [0.068 * S, 0.04 * S], [0.022 * S, 0.07 * S], [0, 0.07 * S]], 10);
    const lanternCap = makeMesh('lantern_cap', capGeo, matBrass);
    lanternCap.position.set(0, -0.08 * S, 0);
    const lanternBase = makeMesh('lantern_base', capGeo, matBrass);
    lanternBase.rotation.x = Math.PI;
    lanternBase.position.set(0, -0.25 * S, 0);
    capGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.062 * S, 0.056 * S, 0.145 * S, 10);
    const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.165 * S, 0);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.056 * S], [0, 0.082 * S]], 8);
    const lanternFlame = makeMesh('lantern_flame', flameGeo, matFlame, false);
    lanternFlame.position.set(0, -0.20 * S, 0);
    flameGeo.dispose();

    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    makeStrutBetween('lantern_bail', [0, 0.01 * S, 0], [0, -0.04 * S, 0], 0.008 * S, matBrass, { parent: lanternPivot });
    for (let g = 0; g < 3; g++) {
        const ga = (g / 3) * Math.PI * 2;
        makeStrutBetween(`lantern_guard_${g}`, [Math.cos(ga) * 0.072 * S, -0.095 * S, Math.sin(ga) * 0.072 * S], [Math.cos(ga) * 0.066 * S, -0.235 * S, Math.sin(ga) * 0.066 * S], 0.006 * S, matBrass, { parent: lanternPivot });
    }

    // Right-side oak water cask tucked between front and rear axles
    const rCask = 0.135 * S;
    const caskLen = 0.34 * S;
    const caskX = -L.bedHalfW - 0.12 * S;
    const caskY = L.bedFloorY + 0.16 * S;
    const caskZ = 0.06 * S;
    const caskGeo = makeLatheProfile([
        [0, -caskLen * 0.5], [rCask * 0.82, -caskLen * 0.5], [rCask, -caskLen * 0.22],
        [rCask * 1.03, 0], [rCask, caskLen * 0.22], [rCask * 0.82, caskLen * 0.5], [0, caskLen * 0.5]
    ], 12);
    caskGeo.rotateX(Math.PI * 0.5);
    const waterCask = makeMesh('side_water_cask', caskGeo, matWoodDark);
    waterCask.position.set(caskX, caskY, caskZ);
    chassisPivot.add(waterCask);
    caskGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(rCask * 0.96, 0.010 * S, 6, 14);
    for (const hz of [-0.10 * S, 0.10 * S]) {
        const hoop = makeMesh(`cask_hoop_${hz > 0 ? 'f' : 'r'}`, hoopGeo, matIron);
        hoop.position.set(caskX, caskY, caskZ + hz);
        chassisPivot.add(hoop);
        makeStrutBetween(`cask_cradle_${hz > 0 ? 'f' : 'r'}`, [-L.bedHalfW + 0.02 * S, caskY - 0.04 * S, caskZ + hz], [caskX, caskY - rCask * 0.5, caskZ + hz], 0.016 * S, matIron, { parent: chassisPivot });
    }
    hoopGeo.dispose();

    // 7. Structure Variants: Golden Hay Load + Bales + Pitchfork OR Covered Prairie Canopy
    if (hayLoad === 'full' || hayLoad === 'covered') {
        const isCovered = hayLoad === 'covered';
        const baleW = 0.56 * S;
        const baleH = 0.34 * S;
        const baleD = 0.78 * S;
        const baleGeo = bakeConvexEdgeHighlight(makeRoundedBox(baleW, baleH, baleD, 0.042 * S, 2, 2.2));
        const twineGeo = makeRoundedBox(baleW + 0.014 * S, baleH + 0.014 * S, 0.022 * S, 0.006 * S, 1, 2.2);

        const baleSpecs = isCovered
            ? [
                { pos: [-0.30 * S, L.bedFloorY + 0.21 * S, -0.42 * S], rot: [0, 0.04, 0] },
                { pos: [0.30 * S, L.bedFloorY + 0.21 * S, -0.34 * S], rot: [0, -0.05, 0] },
                { pos: [0.02 * S, L.bedFloorY + 0.21 * S, 0.42 * S], rot: [0, 0.08, 0] }
            ]
            : [
                { pos: [-0.31 * S, L.bedFloorY + 0.21 * S, -0.52 * S], rot: [0, 0.05, 0] },
                { pos: [0.31 * S, L.bedFloorY + 0.21 * S, -0.44 * S], rot: [0, -0.06, 0] },
                { pos: [-0.26 * S, L.bedFloorY + 0.21 * S, 0.30 * S], rot: [0, -0.04, 0] },
                { pos: [0.28 * S, L.bedFloorY + 0.21 * S, 0.26 * S], rot: [0, 0.07, 0] },
                { pos: [-0.04 * S, L.bedFloorY + 0.54 * S, -0.18 * S], rot: [0.04, 0.14, -0.03] }
            ];

        for (let b = 0; b < baleSpecs.length; b++) {
            const spec = baleSpecs[b];
            const bGrp = makeGroup(`hay_bale_${b}`);
            bGrp.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
            bGrp.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
            bGrp.add(makeMesh(`hay_bale_body_${b}`, baleGeo, matHay));
            for (const tz of [-0.20 * S, 0.20 * S]) {
                const tw = makeMesh(`hay_bale_twine_${b}_${tz > 0 ? 'f' : 'r'}`, twineGeo, matHayTwine);
                tw.position.set(0, 0, tz);
                bGrp.add(tw);
            }
            chassisPivot.add(bGrp);
        }
        baleGeo.dispose();
        twineGeo.dispose();

        if (!isCovered) {
            const moundSpecs = [
                { r: 0.56 * S, sx: 1.18, sy: 0.72, sz: 1.55, pos: [0, L.bedTopY + 0.04 * S, -0.12 * S], seed: 11 },
                { r: 0.44 * S, sx: 1.12, sy: 0.68, sz: 1.25, pos: [-0.14 * S, L.bedTopY + 0.22 * S, -0.48 * S], seed: 23 },
                { r: 0.40 * S, sx: 1.10, sy: 0.66, sz: 1.15, pos: [0.16 * S, L.bedTopY + 0.18 * S, 0.28 * S], seed: 37 }
            ];
            for (let m = 0; m < moundSpecs.length; m++) {
                const ms = moundSpecs[m];
                const blobGeo = makeSmoothBlob(ms.r, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.1, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seed });
                const blob = makeMesh(`hay_mound_${m}`, blobGeo, matHay);
                blob.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
                chassisPivot.add(blob);
                blobGeo.dispose();
            }

            // Asymmetric pitchfork tucked into the rear-right hay mound
            const forkGrp = makeGroup('hay_pitchfork');
            forkGrp.position.set(-0.34 * S, L.bedTopY + 0.28 * S, -0.56 * S);
            forkGrp.rotation.set(-0.42, 0.26, 0.34);
            chassisPivot.add(forkGrp);

            const handleGeo = makeLatheProfile([[0, -0.25 * S], [0.020 * S, -0.25 * S], [0.022 * S, 0.92 * S], [0, 0.92 * S]], 8);
            forkGrp.add(makeMesh('pitchfork_handle', handleGeo, matWoodDark));
            handleGeo.dispose();
            const forkBar = makeMesh('pitchfork_crossbar', makeRoundedBox(0.24 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.2), matIron);
            forkBar.position.set(0, -0.24 * S, 0);
            forkGrp.add(forkBar);
            for (const tx of [-0.10 * S, 0, 0.10 * S]) {
                const tine = makeMesh(`pitchfork_tine_${tx}`, makeRoundedBox(0.016 * S, 0.26 * S, 0.016 * S, 0.004 * S, 1, 2.2), matIron);
                tine.position.set(tx, -0.37 * S, 0.02 * S);
                tine.rotation.x = 0.14;
                forkGrp.add(tine);
            }
        } else {
            // Covered prairie wagon: 4 bentwood hoops + lofted canvas canopy
            const archHalfW = L.bedHalfW + 0.05 * S;
            const archH = 1.02 * S;
            const hoopCount = 4;
            const hoopZ0 = -L.bedHalfL + 0.08 * S;
            const hoopZ1 = L.benchZ - 0.16 * S;
            const archSamples = 13;

            for (let h = 0; h < hoopCount; h++) {
                const hz = hoopZ0 + (h / (hoopCount - 1)) * (hoopZ1 - hoopZ0);
                const pts = [];
                for (let k = 0; k < archSamples; k++) {
                    const ang = Math.PI - (k / (archSamples - 1)) * Math.PI;
                    pts.push([Math.cos(ang) * archHalfW, L.bedTopY - 0.04 * S + Math.sin(ang) * archH, hz]);
                }
                const hoopTube = makeTaperedTube(pts, 0.024 * S, 14, 6);
                chassisPivot.add(makeMesh(`canopy_hoop_${h}`, hoopTube, matWoodDark));
                hoopTube.dispose();
            }

            const archProfile = [];
            for (let k = 0; k < archSamples; k++) {
                const ang = Math.PI - (k / (archSamples - 1)) * Math.PI;
                archProfile.push([Math.cos(ang) * (archHalfW + 0.022 * S), Math.sin(ang) * (archH + 0.022 * S)]);
            }
            for (let k = archSamples - 1; k >= 0; k--) {
                const ang = Math.PI - (k / (archSamples - 1)) * Math.PI;
                archProfile.push([Math.cos(ang) * (archHalfW - 0.004 * S), Math.sin(ang) * (archH - 0.004 * S)]);
            }
            const canopyPath = [
                [0, L.bedTopY - 0.03 * S, hoopZ0 - 0.05 * S],
                [0, L.bedTopY - 0.03 * S, (hoopZ0 + hoopZ1) * 0.5],
                [0, L.bedTopY - 0.03 * S, hoopZ1 + 0.05 * S]
            ];
            const canopyStations = [
                { t: 0.0, profile: archProfile, scaleX: 1.02, scaleY: 1.04 },
                { t: 0.5, profile: archProfile, scaleX: 0.98, scaleY: 0.99 },
                { t: 1.0, profile: archProfile, scaleX: 1.02, scaleY: 1.04 }
            ];
            const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
                tubularSeg: 14, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
            });
            chassisPivot.add(markNamedPart(makeMesh('wagon_canvas_canopy', canopyGeo, matCanvas)));
            canopyGeo.dispose();
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.benchY + 0.10 * S, L.benchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.06 * S, -0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.06 * S, 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
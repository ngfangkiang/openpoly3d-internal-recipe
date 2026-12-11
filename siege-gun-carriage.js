// Asset: siege_gun_carriage | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Heavy medieval wheeled siege cannon carriage with stepped oak cheeks, iron-shod spoked wheels,
// elevating brass gear, recoil-cradle bronze barrel, heraldic plaques, and asymmetric ammo/brazier kit.

export const meta = {
    id: 'siege_gun_carriage',
    name: 'Siege Gun Carriage',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_artillery', 'barrel_elevation', 'recoil_slide', 'equippable_sockets'],
    sceneTags: ['siege', 'cannon', 'gun_carriage', 'artillery', 'medieval', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_bastion', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.5, max: 2.2, step: 0.1 },
        wheelSpokes: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 2 },
        hasAmmoAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Siege Gun', values: { colorway: 'royal_oak', accentColor: '', barrelLength: 1.85, wheelSpokes: 10, hasAmmoAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Piece', values: { colorway: 'iron_bastion', accentColor: '', barrelLength: 1.5, wheelSpokes: 8, hasAmmoAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Bombard', values: { colorway: 'crimson_siege', accentColor: '', barrelLength: 2.2, wheelSpokes: 12, hasAmmoAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Battery', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', barrelLength: 1.95, wheelSpokes: 10, hasAmmoAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Iron Battery', values: { colorway: 'iron_bastion', accentColor: '#FF6B2B', barrelLength: 1.75, wheelSpokes: 12, hasAmmoAndBrazier: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fortress_stone_bastion', 'iron_cannonball_stack', 'wooden_powder_barrel', 'medieval_siege_mantlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCogPoints, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_bastion', 'crimson_siege'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.5, 2.2, 1.85);
    const wheelSpokes = clampInt(options.wheelSpokes, 8, 12, 10);
    const hasAmmoAndBrazier = options.hasAmmoAndBrazier !== undefined ? Boolean(options.hasAmmoAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, wheelSpokes, hasAmmoAndBrazier, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#8B5A32', woodDark: '#5C381D', iron: '#3A404A', barrel: '#A88346', brass: '#D8A94B', heraldry: '#2F5FA8', glow: '#FF9E2C' },
        iron_bastion: { wood: '#664B38', woodDark: '#443225', iron: '#323842', barrel: '#586270', brass: '#C29A4E', heraldry: '#3B6E52', glow: '#FF7A29' },
        crimson_siege: { wood: '#7C322C', woodDark: '#521E1A', iron: '#363A42', barrel: '#B68A44', brass: '#E2B654', heraldry: '#A62C38', glow: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.62 * S,
        wheelW: 0.15 * S,
        wheelTrackX: 0.62 * S,
        axleZ: 0.42 * S,
        axleY: 0.62 * S,
        cheekHalfX: 0.34 * S,
        cheekThick: 0.13 * S,
        trunnionY: 1.06 * S,
        trunnionZ: 0.46 * S,
        barrelLen: barrelLength * S,
        barrelBackZ: -0.70 * S,
        barrelFwdZ: (barrelLength - 0.70) * S,
        rBarrelBreech: 0.215 * S,
        rBarrelMuzzle: 0.185 * S,
        rHub: 0.15 * S,
        rGear: 0.16 * S,
        rBall: 0.095 * S,
        recoilStroke: 0.26 * S
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03 });
    const matWoodDark = makeMat('mat_siege_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03 });
    const matWoodWheel = makeMat('mat_siege_wood_wheel', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matIronWheel = makeMat('mat_siege_iron_wheel', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matBarrel = makeMat('mat_siege_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_siege_brass', 'secondary_trim', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matSponge = makeMat('mat_siege_sponge', 'cloth_accent', { color: '#D8CDB8', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_wood_dark) matByName.mat_siege_wood_dark.color.set(p.woodDark);
        if (matByName.mat_siege_wood_wheel) matByName.mat_siege_wood_wheel.color.set(p.wood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_iron_wheel) matByName.mat_siege_iron_wheel.color.set(p.iron);
        if (matByName.mat_siege_barrel) matByName.mat_siege_barrel.color.set(p.barrel);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.35);
            setNightEmissive(matByName.mat_siege_ember, g, 1.65);
        }
    });

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, 0, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Twin stepped oak carriage cheeks (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = Z, v = Y)
    const cheekPts = [
        [-1.42 * S, 0.03 * S],
        [-0.98 * S, 0.03 * S],
        [0.16 * S, 0.44 * S],
        [0.86 * S, 0.48 * S],
        [0.86 * S, L.trunnionY],
        [0.24 * S, L.trunnionY],
        [0.20 * S, 0.89 * S],
        [-0.24 * S, 0.89 * S],
        [-0.28 * S, 0.72 * S],
        [-0.76 * S, 0.72 * S],
        [-1.42 * S, 0.28 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const cheekMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekHalfX, 0, 0);
        yawPivot.add(cheek);
        cheekMeshes[tag] = cheek;
    }
    cheekGeo.dispose();

    // Heraldic guild plaques on both carriage cheek flanks
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.heraldry, primaryColor: '#E8BC52', accentColor: pal.woodDark });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('carriage_crest_l', cheekMeshes.l, heraldryMat, [0.30 * S, 0.30 * S], { face: '+x', offsetUV: [-0.22 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: yawPivot });
    mountSurfaceDecal('carriage_crest_r', cheekMeshes.r, heraldryMat, [0.30 * S, 0.30 * S], { face: '-x', offsetUV: [0.22 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: yawPivot });

    // Heavy oak transoms bridging the twin cheeks
    const transomW = L.cheekHalfX * 2 - L.cheekThick * 0.4;
    const frontTransom = markNamedPart(makeMesh('carriage_front_transom', makeRoundedBox(transomW, 0.26 * S, 0.22 * S, 0.024 * S, 2, 2.5), matWoodDark));
    frontTransom.position.set(0, 0.72 * S, 0.68 * S);
    const midTransom = markNamedPart(makeMesh('carriage_mid_transom', makeRoundedBox(transomW, 0.20 * S, 0.36 * S, 0.022 * S, 2, 2.5), matWoodDark));
    midTransom.position.set(0, 0.56 * S, -0.22 * S);
    const rearTransom = markNamedPart(makeMesh('carriage_rear_transom', makeRoundedBox(transomW, 0.16 * S, 0.30 * S, 0.020 * S, 2, 2.5), matWoodDark));
    rearTransom.position.set(0, 0.14 * S, -1.18 * S);
    yawPivot.add(frontTransom, midTransom, rearTransom);

    // Iron trail skid plate, recoil spade & forged towing lunette ring at rear
    const trailSkid = makeMesh('carriage_trail_skid', makeRoundedBox(L.cheekHalfX * 2 + L.cheekThick + 0.03 * S, 0.045 * S, 0.48 * S, 0.012 * S, 1, 2.5), matIron);
    trailSkid.position.set(0, 0.0225 * S, -1.20 * S);
    const trailSpade = makeMesh('carriage_trail_spade', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekHalfX * 1.65, 0.22 * S, 0.06 * S, 0.014 * S, 1, 2.5)), matIron);
    trailSpade.position.set(0, 0.12 * S, -1.42 * S);
    trailSpade.rotation.x = 0.28;
    const lunetteGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16);
    lunetteGeo.rotateX(Math.PI * 0.5);
    const lunette = makeMesh('carriage_lunette_ring', lunetteGeo, matIron);
    lunette.position.set(0, 0.14 * S, -1.50 * S);
    lunetteGeo.dispose();
    yawPivot.add(trailSkid, trailSpade, lunette);

    // Iron reinforcing bands & trunnion cap squares on cheeks
    const strapGeo = makeRoundedBox(L.cheekThick + 0.028 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    const capGeo = makeLatheProfile([
        [0.095 * S, -0.075 * S], [0.13 * S, -0.075 * S], [0.13 * S, 0.075 * S], [0.095 * S, 0.075 * S]
    ], 12);
    capGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`trunnion_cap_${tag}`, capGeo, matIron);
        cap.position.set(sgn * L.cheekHalfX, L.trunnionY + 0.03 * S, L.trunnionZ);
        yawPivot.add(cap);

        for (const [bi, bz, by] of [[1, 0.78 * S, 0.78 * S], [2, -0.02 * S, 0.89 * S], [3, -0.52 * S, 0.72 * S]]) {
            const band = makeMesh(`cheek_iron_band_${tag}_${bi}`, strapGeo, matIron);
            band.position.set(sgn * L.cheekHalfX, by, bz);
            yawPivot.add(band);
        }
    }
    strapGeo.dispose();
    capGeo.dispose();

    // Heavy iron-shod timber axle tree & linchpins
    const axleBeam = markNamedPart(makeMesh('carriage_axle_beam', makeRoundedBox(L.wheelTrackX * 2 + 0.34 * S, 0.18 * S, 0.18 * S, 0.03 * S, 2, 2.5), matWoodDark));
    axleBeam.position.set(0, L.axleY, L.axleZ);
    const axleSpindleGeo = makeLatheProfile([
        [0, -(L.wheelTrackX + 0.19 * S)],
        [0.068 * S, -(L.wheelTrackX + 0.19 * S)],
        [0.068 * S, L.wheelTrackX + 0.19 * S],
        [0, L.wheelTrackX + 0.19 * S]
    ], 12);
    axleSpindleGeo.rotateZ(Math.PI * 0.5);
    const axleSpindle = makeMesh('carriage_axle_spindle', axleSpindleGeo, matIron);
    axleSpindle.position.set(0, L.axleY, L.axleZ);
    axleSpindleGeo.dispose();
    yawPivot.add(axleBeam, axleSpindle);

    const pinGeo = makeRoundedBox(0.036 * S, 0.17 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const pin = makeMesh(`axle_linchpin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
        pin.position.set(sgn * (L.wheelTrackX + 0.14 * S), L.axleY + 0.01 * S, L.axleZ);
        yawPivot.add(pin);
    }
    pinGeo.dispose();

    // Twin iron-rimmed spoked artillery wheels (radial_x AO safe)
    const tireGeo = makeLatheProfile([
        [L.rWheel - 0.034 * S, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.46],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel - 0.034 * S, L.wheelW * 0.5],
        [L.rWheel - 0.034 * S, -L.wheelW * 0.5]
    ], 24);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.125 * S, -(L.wheelW - 0.018 * S) * 0.5],
        [L.rWheel - 0.026 * S, -(L.wheelW - 0.018 * S) * 0.5],
        [L.rWheel - 0.026 * S, (L.wheelW - 0.018 * S) * 0.5],
        [L.rWheel - 0.125 * S, (L.wheelW - 0.018 * S) * 0.5],
        [L.rWheel - 0.125 * S, -(L.wheelW - 0.018 * S) * 0.5]
    ], 24);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.13 * S], [0.115 * S, -0.13 * S], [L.rHub, -0.05 * S],
        [L.rHub, 0.05 * S], [0.115 * S, 0.13 * S], [0, 0.13 * S]
    ], 16);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubBandGeo = makeLatheProfile([
        [0.112 * S, -0.024 * S], [0.128 * S, -0.024 * S], [0.128 * S, 0.024 * S], [0.112 * S, 0.024 * S]
    ], 14);
    hubBandGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = L.rWheel - L.rHub - 0.055 * S;
    const spokeGeo = makeRoundedBox(0.056 * S, spokeLen + 0.06 * S, 0.068 * S, 0.014 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, yawPivot, [sgn * L.wheelTrackX, L.axleY, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matIronWheel));
        wheelPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWoodWheel));
        wheelPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matWoodWheel));

        for (const hx of [-0.095 * S, 0.095 * S]) {
            const hb = makeMesh(`wheel_hub_band_${tag}_${hx > 0 ? 'o' : 'i'}`, hubBandGeo, matIronWheel);
            hb.position.set(hx, 0, 0);
            wheelPivot.add(hb);
        }

        const rSpokeMid = L.rHub + spokeLen * 0.5 - 0.01 * S;
        for (let k = 0; k < wheelSpokes; k++) {
            const ang = (k / wheelSpokes) * Math.PI * 2;
            const sp = makeMesh(`wheel_spoke_${tag}_${k + 1}`, spokeGeo, matWoodWheel);
            sp.position.set(0, Math.cos(ang) * rSpokeMid, Math.sin(ang) * rSpokeMid);
            sp.rotation.x = ang;
            wheelPivot.add(sp);
        }
    }
    tireGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); hubBandGeo.dispose(); spokeGeo.dispose();

    // Brass elevating screw & rotary handwheel gear on middle transom
    const screwHousing = makeMesh('elev_screw_housing', makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.14 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matIron);
    screwHousing.position.set(0, 0.64 * S, -0.22 * S);
    const screwShaft = makeMesh('elev_screw_shaft', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.34 * S], [0.072 * S, 0.36 * S], [0.072 * S, 0.40 * S], [0, 0.40 * S]
    ], 12), matBrass);
    screwShaft.position.set(0, 0.66 * S, -0.22 * S);
    yawPivot.add(screwHousing, screwShaft);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', yawPivot, [0, 0.86 * S, -0.22 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('elev_gear_wheel', gearGeo, matBrass)));
    gearGeo.dispose();
    const gSpokeGeo = makeRoundedBox(L.rGear * 1.7, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const gSp1 = makeMesh('elev_gear_spoke_1', gSpokeGeo, matIron);
    const gSp2 = makeMesh('elev_gear_spoke_2', gSpokeGeo, matIron);
    gSp2.rotation.y = Math.PI * 0.5;
    gearPivot.add(gSp1, gSp2);
    gSpokeGeo.dispose();

    // Articulated Cannon Elevation Pivot -> Offset (hero 8 deg pitch) -> Prismatic Recoil Slide
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionY + 0.04 * S, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.14, 0, 0] });

    // Iron trunnion recoil cradle collar + twin trunnion pins seated in cheek caps
    const cradleGeo = makeLatheProfile([
        [L.rBarrelBreech * 0.90, -0.14 * S],
        [L.rBarrelBreech * 1.08, -0.14 * S],
        [L.rBarrelBreech * 1.08, 0.14 * S],
        [L.rBarrelBreech * 0.90, 0.14 * S],
        [L.rBarrelBreech * 0.90, -0.14 * S]
    ], 18);
    cradleGeo.rotateX(Math.PI * 0.5);
    barrelPitchOffset.add(makeMesh('cannon_trunnion_cradle', cradleGeo, matIron));
    cradleGeo.dispose();

    const trunPinGeo = makeLatheProfile([
        [0, -0.43 * S], [0.066 * S, -0.43 * S], [0.066 * S, 0.43 * S], [0, 0.43 * S]
    ], 12);
    trunPinGeo.rotateZ(Math.PI * 0.5);
    barrelPitchOffset.add(makeMesh('cannon_trunnion_pins', trunPinGeo, matIron));
    trunPinGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Multi-stage cast bronze siege barrel (rotateX(+PI/2) maps +Y -> +Z forward)
    const zB = L.barrelBackZ;
    const zM = L.barrelFwdZ;
    const rB = L.rBarrelBreech;
    const rM = L.rBarrelMuzzle;
    const barrelGeo = makeLatheProfile([
        [0, zB - 0.24 * S],
        [0.068 * S, zB - 0.22 * S],
        [0.088 * S, zB - 0.17 * S],
        [0.062 * S, zB - 0.11 * S],
        [0.052 * S, zB - 0.06 * S],
        [rB * 0.88, zB - 0.02 * S],
        [rB * 1.08, zB + 0.02 * S],
        [rB * 1.08, zB + 0.07 * S],
        [rB, zB + 0.09 * S],
        [rB * 0.96, zB + 0.54 * S],
        [rB * 1.04, zB + 0.56 * S],
        [rB * 1.04, zB + 0.60 * S],
        [rB * 0.88, zB + 0.62 * S],
        [rB * 0.82, zM - 0.56 * S],
        [rB * 0.90, zM - 0.54 * S],
        [rB * 0.90, zM - 0.50 * S],
        [rB * 0.76, zM - 0.48 * S],
        [rM * 0.74, zM - 0.18 * S],
        [rM * 1.02, zM - 0.06 * S],
        [rM * 0.94, zM],
        [rM * 0.58, zM],
        [rM * 0.54, zM - 0.34 * S],
        [0, zM - 0.36 * S]
    ], 24);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('cannon_siege_barrel', barrelGeo, matBarrel)));
    barrelGeo.dispose();

    // Sculpted dolphin lifting handles & breech vent plate on top of barrel
    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * 0.072 * S, rB * 0.76, -0.10 * S],
            [sgn * 0.082 * S, rB * 1.18, -0.02 * S],
            [sgn * 0.082 * S, rB * 1.16, 0.14 * S],
            [sgn * 0.072 * S, rB * 0.72, 0.22 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.024 * S, 0.028 * S, 0.026 * S, 0.022 * S], 10, 8);
        recoilPivot.add(makeMesh(`cannon_dolphin_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
        handleGeo.dispose();
    }
    const ventPlate = makeMesh('cannon_vent_plate', makeRoundedBox(0.09 * S, 0.036 * S, 0.13 * S, 0.008 * S, 1, 2.5), matIron);
    ventPlate.position.set(0, rB * 0.98, zB + 0.18 * S);
    const frontSight = makeMesh('cannon_muzzle_sight', makeRoundedBox(0.032 * S, 0.055 * S, 0.045 * S, 0.008 * S, 1, 2.5), matBrass);
    frontSight.position.set(0, rM * 0.96, zM - 0.06 * S);
    recoilPivot.add(ventPlate, frontSight);

    // Hero Asymmetry: Left-cheek rammer/sponge stave + Right-cheek cannonball rack & glowing ember brazier
    if (hasAmmoAndBrazier) {
        const staveX = L.cheekHalfX + L.cheekThick * 0.5 + 0.055 * S;
        const rammerPts = [
            [staveX, 0.34 * S, -1.16 * S],
            [staveX, 0.78 * S, -0.24 * S]
        ];
        const rammerShaft = makeMesh('crew_rammer_shaft', makeTaperedTube(rammerPts, 0.022 * S, 6, 8), matWoodDark);
        const spongeHead = makeMesh('crew_sponge_head', makeLatheProfile([
            [0, -0.10 * S], [0.062 * S, -0.08 * S], [0.066 * S, 0.08 * S], [0, 0.10 * S]
        ], 12), matSponge);
        spongeHead.position.set(staveX, 0.78 * S, -0.24 * S);
        spongeHead.rotation.x = Math.PI * 0.5 - 0.44;
        const rammerCap = makeMesh('crew_rammer_cap', makeLatheProfile([
            [0, -0.06 * S], [0.052 * S, -0.06 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]
        ], 12), matBrass);
        rammerCap.position.set(staveX, 0.34 * S, -1.16 * S);
        rammerCap.rotation.x = Math.PI * 0.5 - 0.44;
        yawPivot.add(rammerShaft, spongeHead, rammerCap);

        for (const [hi, hy, hz] of [[1, 0.44 * S, -0.95 * S], [2, 0.68 * S, -0.45 * S]]) {
            makeStrutBetween(`rammer_hook_${hi}`, [L.cheekHalfX + L.cheekThick * 0.4, hy, hz], [staveX + 0.01 * S, hy, hz], 0.016 * S, matIron, { parent: yawPivot, embed: 0.015 * S });
        }

        // Right-cheek bolted iron cannonball cradle (strictly aft of right wheel)
        const rackX = -(L.cheekHalfX + L.cheekThick * 0.5 + 0.12 * S);
        const rackY = 0.44 * S;
        const rackZ = -0.58 * S;
        const ammoRack = markNamedPart(makeMesh('side_ammo_cradle', makeRoundedBox(0.24 * S, 0.08 * S, 0.44 * S, 0.018 * S, 1, 2.5), matIron));
        ammoRack.position.set(rackX, rackY, rackZ);
        yawPivot.add(ammoRack);
        makeStrutBetween('ammo_rack_brace_f', [-(L.cheekHalfX + L.cheekThick * 0.35), rackY + 0.08 * S, rackZ + 0.14 * S], [rackX, rackY, rackZ + 0.14 * S], 0.02 * S, matIron, { parent: yawPivot, embed: 0.02 * S });
        makeStrutBetween('ammo_rack_brace_b', [-(L.cheekHalfX + L.cheekThick * 0.35), rackY + 0.08 * S, rackZ - 0.14 * S], [rackX, rackY, rackZ - 0.14 * S], 0.02 * S, matIron, { parent: yawPivot, embed: 0.02 * S });

        const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 7 });
        for (const [bi, bx, by, bz] of [
            [1, rackX, rackY + 0.04 * S + L.rBall * 0.85, rackZ - 0.105 * S],
            [2, rackX, rackY + 0.04 * S + L.rBall * 0.85, rackZ + 0.105 * S],
            [3, rackX, rackY + 0.04 * S + L.rBall * 2.25, rackZ]
        ]) {
            const ball = makeMesh(`cannonball_${bi}`, ballGeo, matIron);
            ball.position.set(bx, by, bz);
            yawPivot.add(ball);
        }
        ballGeo.dispose();

        // Rear-right hanging slow-match ember brazier (localized warm nightMode focal accent)
        const brazX = -(L.cheekHalfX + L.cheekThick * 0.5 + 0.14 * S);
        const brazY = 0.42 * S;
        const brazZ = -1.04 * S;
        makeStrutBetween('brazier_arm', [-(L.cheekHalfX + L.cheekThick * 0.3), brazY + 0.12 * S, brazZ], [brazX, brazY + 0.12 * S, brazZ], 0.018 * S, matIron, { parent: yawPivot, embed: 0.02 * S });
        makeStrutBetween('brazier_chain', [brazX, brazY + 0.12 * S, brazZ], [brazX, brazY + 0.02 * S, brazZ], 0.012 * S, matIron, { parent: yawPivot, embed: 0.015 * S });
        const brazBasket = markNamedPart(makeMesh('linstock_brazier_basket', makeLatheProfile([
            [0, -0.09 * S], [0.068 * S, -0.08 * S], [0.095 * S, 0.04 * S], [0.075 * S, 0.04 * S], [0.055 * S, -0.05 * S], [0, -0.05 * S]
        ], 10), matIron));
        brazBasket.position.set(brazX, brazY - 0.03 * S, brazZ);
        const emberCore = makeMesh('linstock_ember_glow', makeSmoothBlob(0.066 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 0.72, seed: 19 }), matEmber, false);
        emberCore.position.set(brazX, brazY + 0.01 * S, brazZ);
        yawPivot.add(brazBasket, emberCore);
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelFwdZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('cargo_slot_1', yawPivot, [0, 0.66 * S, -0.58 * S], [0, 0, 0], { accepts: ['pickup', 'projectile'] });

    addAutoCollider(yawPivot, { name: 'col_carriage_main', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
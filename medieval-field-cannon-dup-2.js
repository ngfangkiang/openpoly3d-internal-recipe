// Asset: medieval_field_cannon | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Siege Artillery: Wheeled Oak Carriage, Traversing Yaw, Elevating/Recoiling Cast Barrel, Optional Mantlet Shield & Shot Rack
export const meta = {
    id: 'medieval_field_cannon',
    name: 'Medieval Field Cannon',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'siege_artillery'],
    sceneTags: ['cannon', 'artillery', 'siege', 'medieval', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_bronze', options: ['royal_bronze', 'iron_siege', 'gilded_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.10 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Bronze Field Gun', values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 1.55, hasGunShield: true, hasAmmoRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Iron Culverin', values: { colorway: 'iron_siege', accentColor: '', barrelLength: 1.25, hasGunShield: false, hasAmmoRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Bombard', values: { colorway: 'gilded_guard', accentColor: '', barrelLength: 1.95, hasGunShield: true, hasAmmoRack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Ready', values: { colorway: 'royal_bronze', accentColor: '#FF9E2C', barrelLength: 1.65, hasGunShield: true, hasAmmoRack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Siege Battery', values: { colorway: 'iron_siege', accentColor: '#C93B4B', barrelLength: 1.75, hasGunShield: false, hasAmmoRack: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_cannonball_stack', 'medieval_gunpowder_barrel', 'medieval_timber_barricade', 'medieval_siege_mantlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_bronze', 'iron_siege', 'gilded_guard'], 'royal_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.25, 1.95, 1.55);
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasAmmoRack = options.hasAmmoRack !== undefined ? Boolean(options.hasAmmoRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasGunShield, hasAmmoRack, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_bronze: { wood: '#9C6B3F', woodDark: '#6E4726', barrel: '#B6894A', iron: '#3A414A', brass: '#D8A84E', crest: '#C93B4B', ember: '#FF9E2C' },
        iron_siege: { wood: '#7D5836', woodDark: '#523620', barrel: '#4A525E', iron: '#2D333B', brass: '#C49A4A', crest: '#8E323C', ember: '#FF6B2C' },
        gilded_guard: { wood: '#8B5434', woodDark: '#5B341E', barrel: '#CFA04C', iron: '#343B46', brass: '#E6BE5A', crest: '#2F6FD6', ember: '#FFB338' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_bronze;
    const crestHex = resolveHex(accentColor, pal.crest);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        rWheel: 0.48 * S,
        wheelX: 0.62 * S,
        axleZ: 0.26 * S,
        axleY: 0.48 * S,
        cheekGapHalf: 0.24 * S,
        cheekThick: 0.11 * S,
        cheekCenterX: 0.295 * S,
        trunnionY: 0.82 * S,
        trunnionZ: 0.28 * S,
        trailRearZ: -1.12 * S,
        barrelLen: barrelLength * S,
        breechLen: barrelLength * 0.42 * S,
        muzzleLen: barrelLength * 0.58 * S,
        rBreech: 0.175 * S,
        rMuzzle: 0.125 * S,
        rBall: 0.088 * S,
        elevRad: 0.105,
        recoilStroke: 0.26 * S
    });

    const matWood = makeMat('mat_cannon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_cannon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matWoodWheel = makeMat('mat_cannon_wood_wheel', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matBarrel = makeMat('mat_cannon_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cannon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84 });
    const matIronWheel = makeMat('mat_cannon_iron_wheel', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_cannon_rope', 'cloth_accent', { color: '#C8B08A', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_cannon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_bronze;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_wood_wheel) matByName.mat_cannon_wood_wheel.color.set(p.wood);
        if (matByName.mat_cannon_wood_dark) matByName.mat_cannon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.barrel);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_ember) {
            matByName.mat_cannon_ember.color.set(eHex);
            setDayEmissive(matByName.mat_cannon_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_cannon_ember, eHex, 1.65);
        }
    });

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, 0, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cheekPts = [
        [L.axleZ + 0.34 * S, L.axleY - 0.05 * S],
        [L.axleZ + 0.36 * S, L.trunnionY + 0.02 * S],
        [L.axleZ - 0.05 * S, L.trunnionY + 0.02 * S],
        [L.axleZ - 0.11 * S, L.trunnionY - 0.10 * S],
        [L.axleZ - 0.42 * S, L.trunnionY - 0.12 * S],
        [L.axleZ - 0.50 * S, L.trunnionY - 0.24 * S],
        [L.trailRearZ + 0.18 * S, 0.23 * S],
        [L.trailRearZ, 0.16 * S],
        [L.trailRearZ + 0.06 * S, 0.015 * S],
        [L.trailRearZ + 0.34 * S, 0.03 * S],
        [L.axleZ - 0.16 * S, L.axleY - 0.08 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.018 * S, {
        axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekCenterX, 0, 0);
        yawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const axleBeam = markNamedPart(makeMesh('carriage_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelX * 1.84, 0.16 * S, 0.17 * S, 0.024 * S, 2, 2.5)), matWoodDark));
    axleBeam.position.set(0, L.axleY, L.axleZ);
    yawPivot.add(axleBeam);

    const spindleGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.054 * S, 0.22 * S], [0.044 * S, 0.24 * S], [0, 0.24 * S]], 12);
    for (const sgn of [-1, 1]) {
        const spindle = makeMesh(`axle_spindle_${sgn > 0 ? 'l' : 'r'}`, spindleGeo, matIron);
        spindle.rotation.z = -sgn * Math.PI * 0.5;
        spindle.position.set(sgn * (L.wheelX - 0.16 * S), L.axleY, L.axleZ);
        yawPivot.add(spindle);
    }
    spindleGeo.dispose();

    const transoms = [
        ['transom_front', L.cheekGapHalf * 2 + 0.06 * S, 0.16 * S, 0.15 * S, L.axleY + 0.10 * S, L.axleZ + 0.24 * S],
        ['transom_breech', L.cheekGapHalf * 2 + 0.06 * S, 0.15 * S, 0.22 * S, L.axleY + 0.02 * S, L.axleZ - 0.34 * S],
        ['transom_trail', L.cheekGapHalf * 2 + 0.06 * S, 0.14 * S, 0.24 * S, 0.12 * S, L.trailRearZ + 0.22 * S]
    ];
    for (const [tName, tw, th, td, ty, tz] of transoms) {
        const tm = makeMesh(tName, bakeConvexEdgeHighlight(makeRoundedBox(tw, th, td, 0.02 * S, 2, 2.5)), matWoodDark);
        tm.position.set(0, ty, tz);
        yawPivot.add(tm);
    }

    const trailSpade = markNamedPart(makeMesh('carriage_trail_spade', bakeConvexEdgeHighlight(makeRoundedBox(L.cheekGapHalf * 2 + 0.26 * S, 0.12 * S, 0.10 * S, 0.016 * S, 2, 2.4)), matIron));
    trailSpade.position.set(0, 0.06 * S, L.trailRearZ + 0.04 * S);
    trailSpade.rotation.x = 0.28;
    yawPivot.add(trailSpade);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.024 * S, 0.042 * S, 0.06 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capSq = makeMesh(`carriage_capsquare_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.022 * S, 0.06 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matIron);
        capSq.position.set(sgn * L.cheekCenterX, L.trunnionY + 0.03 * S, L.trunnionZ);
        yawPivot.add(capSq);

        for (const [si, sy, sz] of [[1, L.trunnionY - 0.10 * S, L.axleZ + 0.30 * S], [2, L.trunnionY - 0.18 * S, L.axleZ - 0.30 * S], [3, 0.18 * S, L.trailRearZ + 0.22 * S]]) {
            const st = makeMesh(`cheek_band_${tag}_${si}`, strapGeo, matIron);
            st.position.set(sgn * L.cheekCenterX, sy, sz);
            yawPivot.add(st);
            const rv = makeMesh(`cheek_rivet_${tag}_${si}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.cheekCenterX + L.cheekThick * 0.5 + 0.012 * S), sy, sz);
            yawPivot.add(rv);
        }

        const handlePts = [
            [sgn * (L.cheekCenterX + L.cheekThick * 0.45), 0.16 * S, L.trailRearZ + 0.30 * S],
            [sgn * (L.cheekCenterX + L.cheekThick * 0.45 + 0.075 * S), 0.17 * S, L.trailRearZ + 0.20 * S],
            [sgn * (L.cheekCenterX + L.cheekThick * 0.45), 0.14 * S, L.trailRearZ + 0.10 * S]
        ];
        yawPivot.add(makeMesh(`trail_handle_${tag}`, makeTaperedTube(handlePts, 0.018 * S, 10, 8), matIron));
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const quoinPts = [[-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.045 * S], [-0.14 * S, 0.14 * S]];
    const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quoinPts, 0.24 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.01 * S }));
    const quoin = markNamedPart(makeMesh('carriage_quoin', quoinGeo, matWoodDark));
    quoin.position.set(0, L.axleY + 0.095 * S, L.axleZ - 0.34 * S);
    yawPivot.add(quoin);
    quoinGeo.dispose();

    const elevScrew = makeMesh('carriage_elev_screw', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.14 * S], [0.065 * S, 0.15 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]], 10), matBrass);
    elevScrew.rotation.x = -Math.PI * 0.5;
    elevScrew.position.set(0, L.axleY + 0.14 * S, L.axleZ - 0.44 * S);
    yawPivot.add(elevScrew);

    const ropePts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const a = t * Math.PI * 2;
        ropePts.push([Math.cos(a) * 0.13 * S, 0.21 * S + Math.sin(a * 2) * 0.012 * S, L.trailRearZ + 0.22 * S + Math.sin(a) * 0.09 * S]);
    }
    yawPivot.add(makeMesh('carriage_breech_rope', makeTaperedTube(ropePts, 0.022 * S, 20, 8, { closed: true }), matRope));

    const hubGeo = makeLatheProfile([
        [0, -0.105 * S], [0.072 * S, -0.105 * S], [0.088 * S, -0.07 * S],
        [0.108 * S, -0.03 * S], [0.108 * S, 0.03 * S], [0.088 * S, 0.07 * S],
        [0.072 * S, 0.105 * S], [0, 0.105 * S]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.032 * S], [0.032 * S, 0.052 * S], [0, 0.052 * S]], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.048 * S, 0.040 * S, 10, 24);
    felloeGeo.rotateY(Math.PI * 0.5);
    const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.015 * S, 0.016 * S, 8, 24);
    tireGeo.rotateY(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.036 * S, L.rWheel - 0.09 * S, 0.044 * S, 0.010 * S, 1, 2.4);
    const wheelBoltGeo = new THREE.SphereGeometry(0.015 * S, 6, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, yawPivot, [sgn * L.wheelX, L.axleY, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matWoodWheel));
        const cap = makeMesh(`wheel_hub_cap_${tag}`, hubCapGeo, matBrass);
        cap.position.set(sgn * 0.095 * S, 0, 0);
        if (sgn < 0) cap.rotation.y = Math.PI;
        wPivot.add(cap);
        wPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWoodWheel));
        wPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matIronWheel));

        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const spoke = makeMesh(`wheel_spoke_${tag}_${k + 1}`, spokeGeo, matWoodWheel);
            spoke.position.set(0, Math.cos(ang) * (L.rWheel * 0.46), Math.sin(ang) * (L.rWheel * 0.46));
            spoke.rotation.x = ang;
            wPivot.add(spoke);

            const wb = makeMesh(`wheel_bolt_${tag}_${k + 1}`, wheelBoltGeo, matIronWheel);
            wb.position.set(sgn * 0.038 * S, Math.cos(ang) * (L.rWheel - 0.048 * S), Math.sin(ang) * (L.rWheel - 0.048 * S));
            wPivot.add(wb);
        }
    }
    hubGeo.dispose(); hubCapGeo.dispose(); felloeGeo.dispose(); tireGeo.dispose(); spokeGeo.dispose(); wheelBoltGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const barrelProfile = [
        [0, -L.breechLen - 0.18 * S],
        [0.055 * S, -L.breechLen - 0.16 * S],
        [0.068 * S, -L.breechLen - 0.11 * S],
        [0.044 * S, -L.breechLen - 0.06 * S],
        [L.rBreech * 0.82, -L.breechLen - 0.02 * S],
        [L.rBreech * 1.08, -L.breechLen + 0.02 * S],
        [L.rBreech * 1.08, -L.breechLen + 0.07 * S],
        [L.rBreech * 0.98, -L.breechLen + 0.09 * S],
        [L.rBreech * 0.94, -0.06 * S],
        [L.rBreech * 1.02, -0.03 * S],
        [L.rBreech * 1.02, 0.02 * S],
        [L.rBreech * 0.88, 0.04 * S],
        [L.rMuzzle * 1.04, L.muzzleLen * 0.55],
        [L.rMuzzle * 1.12, L.muzzleLen * 0.58],
        [L.rMuzzle * 1.12, L.muzzleLen * 0.62],
        [L.rMuzzle * 0.96, L.muzzleLen * 0.64],
        [L.rMuzzle * 0.92, L.muzzleLen - 0.14 * S],
        [L.rMuzzle * 1.18, L.muzzleLen - 0.06 * S],
        [L.rMuzzle * 1.22, L.muzzleLen - 0.02 * S],
        [L.rMuzzle * 1.16, L.muzzleLen],
        [L.rMuzzle * 0.62, L.muzzleLen],
        [L.rMuzzle * 0.60, L.muzzleLen - 0.24 * S],
        [0, L.muzzleLen - 0.26 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 22);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel', barrelGeo, matBarrel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const trunnionGeo = makeLatheProfile([[0, -L.cheekCenterX - 0.04 * S], [0.056 * S, -L.cheekCenterX - 0.04 * S], [0.056 * S, L.cheekCenterX + 0.04 * S], [0, L.cheekCenterX + 0.04 * S]], 12);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    recoilPivot.add(makeMesh('cannon_trunnions', trunnionGeo, matIron));
    trunnionGeo.dispose();

    for (const sgn of [-1, 1]) {
        const dPts = [
            [sgn * 0.068 * S, L.rBreech * 0.84, -0.08 * S],
            [sgn * 0.082 * S, L.rBreech * 1.26, 0.02 * S],
            [sgn * 0.065 * S, L.rBreech * 0.82, 0.12 * S]
        ];
        recoilPivot.add(makeMesh(`barrel_dolphin_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(dPts, 0.018 * S, 10, 8), matBrass));
    }

    const ventPan = makeMesh('barrel_vent_pan', makeRoundedBox(0.08 * S, 0.035 * S, 0.09 * S, 0.008 * S, 1, 2.5), matBrass);
    ventPan.position.set(0, L.rBreech * 0.98, -L.breechLen + 0.12 * S);
    recoilPivot.add(ventPan);

    const fusePts = [
        [0, L.rBreech * 1.0, -L.breechLen + 0.12 * S],
        [0.02 * S, L.rBreech * 1.16, -L.breechLen + 0.07 * S],
        [-0.015 * S, L.rBreech * 1.28, -L.breechLen + 0.02 * S]
    ];
    recoilPivot.add(makeMesh('barrel_fuse_cord', makeTaperedTube(fusePts, 0.010 * S, 8, 6), matRope));
    const fuseTip = makeMesh('barrel_fuse_ember', new THREE.SphereGeometry(0.022 * S, 8, 6), matEmber, false);
    fuseTip.position.set(-0.015 * S, L.rBreech * 1.28, -L.breechLen + 0.02 * S);
    recoilPivot.add(fuseTip);

    const crestMat = makeCanvasDecal('mat_cannon_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: crestHex });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });

    if (hasGunShield) {
        const shieldZ = L.axleZ + 0.36 * S;
        const apron = markNamedPart(makeMesh('mantlet_lower_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.28 * S, 0.065 * S, 0.014 * S, 2, 2.5)), matWood));
        apron.position.set(0, 0.44 * S, shieldZ);
        yawPivot.add(apron);

        const apronBand = makeMesh('mantlet_apron_band', makeRoundedBox(1.01 * S, 0.048 * S, 0.08 * S, 0.010 * S, 1, 2.5), matIron);
        apronBand.position.set(0, 0.32 * S, shieldZ);
        yawPivot.add(apronBand);

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.31 * S, 0.58 * S, 0.065 * S, 0.016 * S, 2, 2.5));
        const rimGeo = makeRoundedBox(0.33 * S, 0.048 * S, 0.082 * S, 0.010 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wx = sgn * 0.355 * S;
            const wing = markNamedPart(makeMesh(`mantlet_wing_${tag}`, wingGeo, matWood));
            wing.position.set(wx, 0.84 * S, shieldZ);
            yawPivot.add(wing);

            const topRim = makeMesh(`mantlet_rim_${tag}`, rimGeo, matIron);
            topRim.position.set(wx, 1.12 * S, shieldZ);
            yawPivot.add(topRim);

            makeStrutBetween(`mantlet_brace_${tag}`, [sgn * L.cheekCenterX, L.trunnionY - 0.14 * S, L.axleZ + 0.16 * S], [wx, 0.78 * S, shieldZ - 0.02 * S], 0.024 * S, matIron, { parent: yawPivot, embed: 0.025 * S });

            mountSurfaceDecal(`mantlet_crest_${tag}`, wing, crestMat, [0.22 * S, 0.26 * S], {
                face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: yawPivot
            });
        }
        wingGeo.dispose();
        rimGeo.dispose();
    } else {
        const badgePlate = makeMesh('front_transom_plate', makeRoundedBox(0.34 * S, 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
        badgePlate.position.set(0, L.axleY + 0.10 * S, L.axleZ + 0.32 * S);
        yawPivot.add(badgePlate);
        mountSurfaceDecal('front_transom_crest', badgePlate, crestMat, [0.16 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: yawPivot
        });
    }

    if (hasAmmoRack) {
        const rackX = L.cheekCenterX + 0.16 * S;
        const rackZ = -0.58 * S;
        const rackY = 0.24 * S;
        const rackBase = markNamedPart(makeMesh('ammo_shot_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.42 * S, 0.014 * S, 2, 2.5)), matWoodDark));
        rackBase.position.set(rackX, rackY, rackZ);
        yawPivot.add(rackBase);

        makeStrutBetween('ammo_rack_brace_f', [L.cheekCenterX, rackY + 0.08 * S, rackZ + 0.14 * S], [rackX, rackY, rackZ + 0.14 * S], 0.018 * S, matIron, { parent: yawPivot, embed: 0.02 * S });
        makeStrutBetween('ammo_rack_brace_b', [L.cheekCenterX, rackY + 0.06 * S, rackZ - 0.14 * S], [rackX, rackY, rackZ - 0.14 * S], 0.018 * S, matIron, { parent: yawPivot, embed: 0.02 * S });

        const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
        const ballOffsets = [
            [0, L.rBall + 0.03 * S, -0.10 * S],
            [0, L.rBall + 0.03 * S, 0.10 * S],
            [0, L.rBall * 2.55 + 0.02 * S, 0]
        ];
        for (const [bi, [bx, by, bz]] of ballOffsets.entries()) {
            const ball = makeMesh(`cannonball_${bi + 1}`, ballGeo, matIron);
            ball.position.set(rackX + bx + (rand() - 0.5) * 0.008 * S, rackY + by, rackZ + bz);
            yawPivot.add(ball);
        }
        ballGeo.dispose();

        const ramX = -(L.cheekCenterX + 0.11 * S);
        const ramStaff = markNamedPart(makeMesh('cannon_rammer_staff', makeLatheProfile([[0, -0.56 * S], [0.020 * S, -0.56 * S], [0.020 * S, 0.56 * S], [0, 0.56 * S]], 10), matWood));
        ramStaff.rotation.x = Math.PI * 0.5 - 0.22;
        ramStaff.position.set(ramX, 0.34 * S, -0.58 * S);
        yawPivot.add(ramStaff);

        const ramSponge = makeMesh('cannon_rammer_sponge', makeLatheProfile([[0, 0], [0.056 * S, 0.01 * S], [0.062 * S, 0.08 * S], [0.054 * S, 0.15 * S], [0, 0.16 * S]], 10), matRope);
        ramSponge.rotation.x = Math.PI * 0.5 - 0.22;
        ramSponge.position.set(ramX, 0.45 * S, -0.06 * S);
        yawPivot.add(ramSponge);

        const ramCap = makeMesh('cannon_rammer_cap', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.07 * S], [0, 0.07 * S]], 10), matBrass);
        ramCap.rotation.x = Math.PI * 0.5 - 0.22;
        ramCap.position.set(ramX, 0.21 * S, -1.14 * S);
        yawPivot.add(ramCap);

        for (const [ri, ry, rz] of [[1, 0.39 * S, -0.34 * S], [2, 0.27 * S, -0.84 * S]]) {
            makeStrutBetween(`rammer_hook_${ri}`, [-L.cheekCenterX, ry, rz], [ramX, ry, rz], 0.014 * S, matIron, { parent: yawPivot, embed: 0.02 * S });
        }

        const linstockShaft = makeMesh('cannon_linstock', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.52 * S], [0, 0.52 * S]], 8), matWoodDark);
        linstockShaft.position.set(-L.cheekCenterX - 0.08 * S, 0.18 * S, L.trailRearZ + 0.24 * S);
        linstockShaft.rotation.z = 0.22;
        linstockShaft.rotation.x = -0.18;
        yawPivot.add(linstockShaft);

        const linstockGlow = makeMesh('linstock_ember', new THREE.SphereGeometry(0.028 * S, 8, 6), matEmber, false);
        linstockGlow.position.set(-L.cheekCenterX - 0.19 * S, 0.68 * S, L.trailRearZ + 0.15 * S);
        yawPivot.add(linstockGlow);
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('ammo_slot', yawPivot, [0, 0.22 * S, L.trailRearZ + 0.22 * S], [0, Math.PI, 0], { accepts: ['projectile', 'prop_small'] });

    addAutoCollider(yawPivot, { name: 'col_cannon_carriage', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
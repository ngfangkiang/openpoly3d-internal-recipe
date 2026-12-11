// Asset: grape_shot_canister | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Naval Artillery Canister Shot: Bursting Nose Crown -> Vented Brass Collar -> Caged Grape-Shot Tiers -> Canted Wooden Sabot

export const meta = {
    id: 'grape_shot_canister',
    name: 'Grape Shot Canister',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'artillery_canister', 'energy_core'],
    sceneTags: ['projectile', 'grapeshot', 'canister', 'artillery', 'naval', 'pirate', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_brass', options: ['naval_brass', 'ironclad_black', 'pirate_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        shotTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Naval 12-Pdr', values: { colorway: 'naval_brass', accentColor: '', canisterLength: 0.56, shotTiers: 3, finCount: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Swivel Shot', values: { colorway: 'ironclad_black', accentColor: '', canisterLength: 0.44, shotTiers: 2, finCount: 3, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Broadside Canister', values: { colorway: 'pirate_crimson', accentColor: '', canisterLength: 0.68, shotTiers: 3, finCount: 4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hot-Shot Ember Round', values: { colorway: 'naval_brass', accentColor: '#FF9E2C', canisterLength: 0.60, shotTiers: 3, finCount: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Tier Boarding Round', values: { colorway: 'pirate_crimson', accentColor: '#FF3B6B', canisterLength: 0.52, shotTiers: 2, finCount: 4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_deck_cannon', 'black_powder_keg', 'chain_shot_bola', 'pirate_gunner_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_brass', 'ironclad_black', 'pirate_crimson'], 'naval_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterLength = clamp(options.canisterLength, 0.44, 0.68, 0.56);
    const shotTiers = clampInt(options.shotTiers, 2, 3, 3);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterLength, shotTiers, finCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        naval_brass: { iron: '#434B56', brass: '#D4A24C', shot: '#2B313A', wood: '#8B5E34', rope: '#C8A97E', paint: '#2A4E73', ember: '#FF9E2C' },
        ironclad_black: { iron: '#343A42', brass: '#A6936B', shot: '#1F242B', wood: '#5E3F24', rope: '#9C8A70', paint: '#4A525D', ember: '#FF6B2B' },
        pirate_crimson: { iron: '#3E434D', brass: '#E0AC48', shot: '#262A32', wood: '#6E4726', rope: '#BFA074', paint: '#A8323E', ember: '#FF4E3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_brass;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: canisterLength * S,
        halfL: canisterLength * 0.5 * S,
        rCore: 0.044 * S,
        rCanister: 0.086 * S,
        rSabot: 0.088 * S,
        rWaist: 0.056 * S,
        rCollar: 0.082 * S,
        rShot: 0.025 * S,
        sabotLen: 0.115 * S,
        collarLen: 0.068 * S,
        noseLen: 0.118 * S,
        fuseLen: 0.058 * S,
        finLen: 0.115 * S,
        shotTiers,
        finCount
    });

    const matIron = makeMat('mat_grape_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_grape_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matShot = makeMat('mat_grape_shot', 'primary_surface', {
        color: pal.shot, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matWood = makeMat('mat_grape_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matRope = makeMat('mat_grape_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'uniform'
    });
    const matPaint = makeMat('mat_grape_paint', 'secondary_trim', {
        color: pal.paint, roughness: 0.48, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matEmber = makeMat('mat_grape_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.14,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_brass;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_grape_iron) matByName.mat_grape_iron.color.set(p.iron);
        if (matByName.mat_grape_brass) matByName.mat_grape_brass.color.set(p.brass);
        if (matByName.mat_grape_shot) matByName.mat_grape_shot.color.set(p.shot);
        if (matByName.mat_grape_wood) matByName.mat_grape_wood.color.set(p.wood);
        if (matByName.mat_grape_rope) matByName.mat_grape_rope.color.set(p.rope);
        if (matByName.mat_grape_paint) matByName.mat_grape_paint.color.set(p.paint);
        if (matByName.mat_grape_ember) {
            matByName.mat_grape_ember.color.set(eHex);
            setDayEmissive(matByName.mat_grape_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_grape_ember, eHex, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const tailZ = -L.halfL;
    const sabotEndZ = tailZ + L.sabotLen;
    const bodyStartZ = sabotEndZ - 0.010 * S;
    const noseStartZ = L.halfL - L.noseLen;
    const collarStartZ = noseStartZ - L.collarLen;
    const bodyEndZ = collarStartZ + 0.010 * S;
    const bodyLen = Math.max(0.12 * S, bodyEndZ - bodyStartZ);

    // Stage 4: Wooden Sabot Base, Primer Cup & Canted Stabilizer Fins
    const sabotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, tailZ],
        [L.rSabot * 0.62, tailZ],
        [L.rSabot * 0.96, tailZ + L.sabotLen * 0.18],
        [L.rSabot * 1.04, tailZ + L.sabotLen * 0.42],
        [L.rWaist, tailZ + L.sabotLen * 0.78],
        [L.rCanister * 0.94, sabotEndZ],
        [0, sabotEndZ]
    ], 16));
    sabotGeo.rotateX(Math.PI * 0.5);
    const sabotMesh = markNamedPart(makeMesh('grape_wooden_sabot', sabotGeo, matWood));
    spinPivot.add(sabotMesh);
    sabotGeo.dispose();

    const sabotRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSabot * 0.96, 0], [L.rSabot * 1.12, 0.004 * S],
        [L.rSabot * 1.12, 0.024 * S], [L.rSabot * 0.96, 0.028 * S]
    ], 16));
    sabotRingGeo.rotateX(Math.PI * 0.5);
    const sabotRing = markNamedPart(makeMesh('grape_sabot_obturator', sabotRingGeo, matBrass));
    sabotRing.position.set(0, 0, tailZ + L.sabotLen * 0.28);
    spinPivot.add(sabotRing);
    sabotRingGeo.dispose();

    const primerGeo = makeRecessedPanel(L.rSabot * 1.05, L.rSabot * 1.05, 0.026 * S, 0.012 * S, 0.014 * S, 0.003 * S);
    const primerCup = markNamedPart(makeMesh('grape_rear_primer_cup', primerGeo, matBrass));
    primerCup.rotation.y = Math.PI;
    primerCup.position.set(0, 0, tailZ + 0.004 * S);
    spinPivot.add(primerCup);
    primerGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.92, 0],
        [L.finLen, 0.018 * S],
        [L.finLen * 0.52, 0.048 * S],
        [L.finLen * 0.14, 0.056 * S],
        [0, 0.032 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI * 0.25;
        const fin = markNamedPart(makeMesh(`grape_sabot_fin_${i + 1}`, finGeo, matIron));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.075, 0, ang - Math.PI * 0.5);
        fin.position.set(Math.cos(ang) * (L.rWaist * 0.92), Math.sin(ang) * (L.rWaist * 0.92), tailZ + 0.016 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    // Stage 3: Central Spindle, Exposed Grape-Shot Tiers, Iron Cage Ribs, Hoops & Hemp Wrap
    const spindleGeo = makeLatheProfile([
        [0, bodyStartZ - 0.01 * S],
        [L.rCore * 1.15, bodyStartZ],
        [L.rCore, bodyStartZ + bodyLen * 0.5],
        [L.rCore * 1.15, bodyEndZ],
        [0, bodyEndZ + 0.01 * S]
    ], 14);
    spindleGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grape_central_spindle', spindleGeo, matPaint)));
    spindleGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCanister * 1.06, 0], [L.rCanister * 1.08, 0.018 * S],
        [L.rCanister * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16));
    plateGeo.rotateX(Math.PI * 0.5);
    const aftPlate = markNamedPart(makeMesh('grape_aft_plate', plateGeo, matIron));
    aftPlate.position.set(0, 0, bodyStartZ - 0.004 * S);
    spinPivot.add(aftPlate);
    const fwdPlate = markNamedPart(makeMesh('grape_fwd_plate', plateGeo, matIron));
    fwdPlate.position.set(0, 0, bodyEndZ - 0.018 * S);
    spinPivot.add(fwdPlate);
    plateGeo.dispose();

    const shotGeo = new THREE.SphereGeometry(L.rShot, 10, 8);
    const ballsPerTier = 6;
    const rShotOrbit = L.rCore + L.rShot * 0.92;
    for (let t = 0; t < L.shotTiers; t++) {
        const frac = (t + 0.5) / L.shotTiers;
        const tz = bodyStartZ + 0.024 * S + frac * (bodyLen - 0.048 * S);
        const phase = (t % 2) * (Math.PI / ballsPerTier);
        for (let b = 0; b < ballsPerTier; b++) {
            const ang = (b / ballsPerTier) * Math.PI * 2 + phase;
            const ball = makeMesh(`grape_shot_ball_t${t + 1}_${b + 1}`, shotGeo, matShot);
            ball.position.set(Math.cos(ang) * rShotOrbit, Math.sin(ang) * rShotOrbit, tz);
            spinPivot.add(ball);
        }
    }
    shotGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, bodyLen + 0.012 * S, 0.003 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = markNamedPart(makeMesh(`grape_cage_rib_${i + 1}`, ribGeo, matIron));
        rib.rotation.z = ang;
        rib.position.set(Math.cos(ang) * (L.rCanister + 0.002 * S), Math.sin(ang) * (L.rCanister + 0.002 * S), (bodyStartZ + bodyEndZ) * 0.5);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCanister * 0.96, 0], [L.rCanister * 1.12, 0.003 * S],
        [L.rCanister * 1.12, 0.016 * S], [L.rCanister * 0.96, 0.019 * S]
    ], 16));
    hoopGeo.rotateX(Math.PI * 0.5);
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
    for (let h = 0; h < L.shotTiers - 1; h++) {
        const hz = bodyStartZ + ((h + 1) / L.shotTiers) * bodyLen - 0.009 * S;
        const hoop = markNamedPart(makeMesh(`grape_canister_hoop_${h + 1}`, hoopGeo, matBrass));
        hoop.position.set(0, 0, hz);
        spinPivot.add(hoop);
        for (let r = 0; r < 6; r++) {
            const a = (r / 6) * Math.PI * 2;
            const riv = makeMesh(`grape_hoop_rivet_${h + 1}_${r + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(a) * (L.rCanister * 1.12), Math.sin(a) * (L.rCanister * 1.12), hz + 0.0095 * S);
            spinPivot.add(riv);
        }
    }
    hoopGeo.dispose();
    rivetGeo.dispose();

    const ropePts = [];
    const ropeTurns = L.shotTiers + 1;
    for (let k = 0; k <= 28; k++) {
        const u = k / 28;
        const ang = u * Math.PI * 2 * ropeTurns;
        const r = L.rCanister * 1.045;
        ropePts.push([Math.cos(ang) * r, Math.sin(ang) * r, bodyStartZ + 0.022 * S + u * (bodyLen - 0.044 * S)]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.0065 * S, 28, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('grape_hemp_binding', ropeGeo, matRope)));
    ropeGeo.dispose();

    // Stage 2: Stepped Brass Bursting Collar, Recessed Vents, Caliber Stencil & Ember Core
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.08, 0],
        [L.rCollar * 1.04, L.collarLen * 0.35],
        [L.rCollar * 0.96, L.collarLen * 0.85],
        [L.rCollar * 0.84, L.collarLen],
        [0, L.collarLen]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('grape_bursting_collar', collarGeo, matBrass));
    collarMesh.position.set(0, 0, collarStartZ);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.020 * S, 0.038 * S, 0.016 * S, 0.004 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`grape_collar_vent_${i + 1}`, ventGeo, matIron);
        vent.rotation.order = 'ZYX';
        vent.rotation.set(-Math.PI * 0.5, 0, a - Math.PI * 0.5);
        vent.position.set(Math.cos(a) * (L.rCollar * 0.96), Math.sin(a) * (L.rCollar * 0.96), collarStartZ + L.collarLen * 0.48);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const matStencil = makeCanvasDecal('mat_grape_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B84B';
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12-PDR', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('grape_caliber_stencil', collarMesh, matStencil, [0.056 * S, 0.028 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarStartZ + L.collarLen * 0.5], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberRingGeo = new THREE.TorusGeometry(L.rCollar * 1.04, 0.006 * S, 8, 18);
    corePivot.add(markNamedPart(makeMesh('grape_ember_band', emberRingGeo, matEmber, false)));
    emberRingGeo.dispose();

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const sp = makeMesh(`grape_ember_pip_${i + 1}`, sparkGeo, matEmber, false);
        sp.position.set(Math.cos(a) * (L.rCollar * 1.07), Math.sin(a) * (L.rCollar * 1.07), 0);
        corePivot.add(sp);
    }
    sparkGeo.dispose();

    // Stage 1: Tapered Cast-Iron Nose Crown, Bursting Petals & Brass Percussion Fuse Tip
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.88, 0],
        [L.rCollar * 0.78, L.noseLen * 0.32],
        [L.rCollar * 0.52, L.noseLen * 0.68],
        [L.rCollar * 0.28, L.noseLen * 0.92],
        [0, L.noseLen * 0.92]
    ], 16));
    noseGeo.rotateX(Math.PI * 0.5);
    const noseCrown = markNamedPart(makeMesh('grape_nose_crown', noseGeo, matIron));
    noseCrown.position.set(0, 0, noseStartZ - 0.006 * S);
    spinPivot.add(noseCrown);
    noseGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.noseLen * 0.72, 0],
        [L.noseLen * 0.84, 0.012 * S],
        [L.noseLen * 0.36, 0.026 * S],
        [0, 0.024 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const petal = markNamedPart(makeMesh(`grape_nose_petal_${i + 1}`, petalGeo, matBrass));
        petal.rotation.order = 'ZYX';
        petal.rotation.set(0, 0, a - Math.PI * 0.5);
        petal.position.set(Math.cos(a) * (L.rCollar * 0.44), Math.sin(a) * (L.rCollar * 0.44), noseStartZ + 0.004 * S);
        spinPivot.add(petal);
    }
    petalGeo.dispose();

    const fuseBaseZ = noseStartZ + L.noseLen * 0.78;
    const fuseGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.fuseLen, 0.028 * S, 0.036 * S, 0.028 * S, 0.36), 0.18);
    fuseGeo.rotateX(Math.PI * 0.5);
    const fuseTip = markNamedPart(makeMesh('grape_percussion_fuse', fuseGeo, matBrass));
    fuseTip.position.set(0, 0, fuseBaseZ);
    spinPivot.add(fuseTip);
    fuseGeo.dispose();

    const noseTipZ = fuseBaseZ + L.fuseLen;
    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailZ - 0.014 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grape_canister_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
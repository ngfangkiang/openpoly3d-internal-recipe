// Asset: flintlock_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
export const meta = {
    id: 'flintlock_pistol',
    name: 'Buccaneer Flintlock Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'flintlock_action', 'muzzle_fx'],
    sceneTags: ['weapon', 'pistol', 'flintlock', 'pirate', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'buccaneer', options: ['buccaneer', 'royal_navy', 'cursed_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.46, step: 0.04 },
        hasRamrod: { type: 'boolean', group: 'structure', default: true },
        hasFlaredMuzzle: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Flintlock', values: { finish: 'buccaneer', accentColor: '', barrelLength: 0.34, hasRamrod: true, hasFlaredMuzzle: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Muff Pistol', values: { finish: 'royal_navy', accentColor: '', barrelLength: 0.26, hasRamrod: false, hasFlaredMuzzle: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Horseman Dragoon', values: { finish: 'cursed_gold', accentColor: '', barrelLength: 0.46, hasRamrod: true, hasFlaredMuzzle: false, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Ember Flintlock', values: { finish: 'cursed_gold', accentColor: '#FF9E2C', barrelLength: 0.36, hasRamrod: true, hasFlaredMuzzle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deck Blunderbuss', values: { finish: 'buccaneer', accentColor: '#00E5FF', barrelLength: 0.30, hasRamrod: true, hasFlaredMuzzle: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_cutlass', 'powder_horn_flask', 'captain_tricorn_hat', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['buccaneer', 'royal_navy', 'cursed_gold'], 'buccaneer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.46, 0.34);
    const hasRamrod = options.hasRamrod !== undefined ? Boolean(options.hasRamrod) : true;
    const hasFlaredMuzzle = Boolean(options.hasFlaredMuzzle);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, hasRamrod, hasFlaredMuzzle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'cursed_gold' ? 'legendary' : finish === 'royal_navy' ? 'epic' : 'rare'
    });

    const PALETTES = {
        buccaneer: { wood: '#8B542F', leather: '#4B2E1B', iron: '#3A414A', steel: '#A8B5C2', brass: '#D4A24C', flint: '#5E646C', glow: '#FF9E2C' },
        royal_navy: { wood: '#663B24', leather: '#2C2623', iron: '#2F3640', steel: '#C2CEDB', brass: '#DFB660', flint: '#68707A', glow: '#38BDF8' },
        cursed_gold: { wood: '#3E2723', leather: '#2A1D1F', iron: '#262B34', steel: '#9BA7B4', brass: '#E8B84B', flint: '#4D5560', glow: '#FF6B2B' }
    };
    const pal = PALETTES[finish] || PALETTES.buccaneer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelLength * S;
    const breechZ = 0.022 * S;
    const muzzleZ = breechZ + barrelLen;
    const forestockEndZ = muzzleZ - (hasFlaredMuzzle ? 0.068 : 0.044) * S;

    const L = strictLayout({
        S,
        barrelLen,
        breechZ,
        muzzleZ,
        forestockEndZ,
        barrelY: 0.092 * S,
        stockThickX: 0.052 * S,
        rBreech: 0.029 * S,
        rMuzzle: 0.022 * S,
        rFlared: 0.039 * S,
        rPommel: 0.036 * S,
        rRamrod: 0.0085 * S,
        rRivet: 0.0055 * S,
        lockZ: 0.068 * S,
        lockY: 0.070 * S,
        lockFaceX: 0.028 * S
    });

    const matWood = makeMat('mat_flint_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_flint_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matIron = makeMat('mat_flint_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_flint_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_flint_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matBore = makeMat('mat_flint_bore', 'primary_surface', {
        color: '#161A20', roughness: 0.90, metalness: 0.04
    });
    const matFlint = makeMat('mat_flint_stone', 'stone_mineral', {
        color: pal.flint, roughness: 0.54, metalness: 0.06
    });
    const matEmber = makeMat('mat_flint_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.buccaneer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flint_wood) matByName.mat_flint_wood.color.set(p.wood);
        if (matByName.mat_flint_leather) matByName.mat_flint_leather.color.set(p.leather);
        if (matByName.mat_flint_iron) matByName.mat_flint_iron.color.set(p.iron);
        if (matByName.mat_flint_steel) matByName.mat_flint_steel.color.set(p.steel);
        if (matByName.mat_flint_brass) matByName.mat_flint_brass.color.set(p.brass);
        if (matByName.mat_flint_stone) matByName.mat_flint_stone.color.set(p.flint);
        if (matByName.mat_flint_ember) {
            matByName.mat_flint_ember.color.set(g);
            setDayEmissive(matByName.mat_flint_ember, g, 0.28);
            setNightEmissive(matByName.mat_flint_ember, g, 1.55);
        }
    });

    // 1. Sculpted Curved Wooden Stock & Forestock (2D u -> +Z, v -> +Y)
    const stockPts = [
        [-0.102 * S, -0.092 * S],
        [-0.072 * S, -0.118 * S],
        [-0.018 * S, -0.048 * S],
        [0.022 * S, 0.018 * S],
        [0.078 * S, 0.040 * S],
        [L.forestockEndZ, 0.056 * S],
        [L.forestockEndZ + 0.012 * S, 0.086 * S],
        [0.052 * S, 0.094 * S],
        [0.008 * S, 0.082 * S],
        [-0.028 * S, 0.044 * S],
        [-0.068 * S, -0.016 * S],
        [-0.108 * S, -0.062 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('pistol_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Tactile Leather Grip Wrap centered at [0, 0, 0]
    const gripWrapPts = [
        [-0.056 * S, -0.046 * S],
        [-0.032 * S, -0.068 * S],
        [0.020 * S, -0.006 * S],
        [0.012 * S, 0.038 * S],
        [-0.018 * S, 0.036 * S],
        [-0.058 * S, -0.012 * S]
    ];
    const gripWrapGeo = makeBeveledExtrude(gripWrapPts, L.stockThickX + 0.008 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const gripWrap = markNamedPart(makeMesh('pistol_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Grip binding ribs for chunky vinyl tactile grip
    for (let i = 0; i < 3; i++) {
        const t = (i - 1) * 0.022 * S;
        const ribGeo = makeRoundedBox(L.stockThickX + 0.016 * S, 0.011 * S, 0.054 * S, 0.004 * S, 2, 2.4);
        const rib = makeMesh(`pistol_grip_rib_${i}`, ribGeo, matBrass);
        rib.position.set(0, -0.010 * S + t * 0.92, -0.016 * S + t * 0.72);
        rib.rotation.x = 0.62;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Chunky Brass Bird's-Head Butt Pommel Cap (closed watertight Lathe)
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.034 * S],
        [L.rPommel * 0.55, -0.030 * S],
        [L.rPommel * 0.96, -0.014 * S],
        [L.rPommel, 0.006 * S],
        [L.rPommel * 0.86, 0.026 * S],
        [L.rPommel * 0.72, 0.036 * S],
        [0, 0.036 * S]
    ], 16), 0.14);
    const pommelMesh = markNamedPart(makeMesh('pistol_butt_pommel', pommelGeo, matBrass));
    pommelMesh.position.set(0, -0.088 * S, -0.088 * S);
    pommelMesh.rotation.x = 0.76;
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelStudGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const pommelStud = makeMesh('pistol_pommel_stud', pommelStudGeo, matSteel);
    pommelStud.position.set(0, -0.114 * S, -0.112 * S);
    animGroup.add(pommelStud);
    pommelStudGeo.dispose();

    // Brass Wrist Thumb Escutcheon (top-down hero detail)
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.044 * S, 0.004 * S, 2, 2.5), 0.12);
    const escutcheon = markNamedPart(makeMesh('pistol_wrist_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(0, 0.068 * S, -0.012 * S);
    escutcheon.rotation.x = -0.68;
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    // 2. Heavy Sculpted Barrel & Muzzle (Lathe rotated +90 deg X so +Y -> +Z)
    const barrelPts = hasFlaredMuzzle
        ? [
            [0, -0.016 * S],
            [L.rBreech * 0.96, -0.014 * S],
            [L.rBreech * 1.12, 0.002 * S],
            [L.rBreech * 1.12, 0.024 * S],
            [L.rBreech, 0.036 * S],
            [L.rBreech * 0.94, L.barrelLen * 0.36],
            [L.rMuzzle * 1.04, L.barrelLen * 0.38],
            [L.rMuzzle * 0.92, L.barrelLen * 0.66],
            [L.rMuzzle * 1.12, L.barrelLen * 0.78],
            [L.rFlared, L.barrelLen * 0.94],
            [L.rFlared * 1.08, L.barrelLen],
            [L.rFlared * 0.78, L.barrelLen],
            [L.rFlared * 0.64, L.barrelLen - 0.022 * S],
            [0, L.barrelLen - 0.024 * S]
        ]
        : [
            [0, -0.016 * S],
            [L.rBreech * 0.96, -0.014 * S],
            [L.rBreech * 1.12, 0.002 * S],
            [L.rBreech * 1.12, 0.026 * S],
            [L.rBreech, 0.038 * S],
            [L.rBreech * 0.95, L.barrelLen * 0.36],
            [L.rBreech * 1.02, L.barrelLen * 0.39],
            [L.rMuzzle * 1.06, L.barrelLen * 0.42],
            [L.rMuzzle, L.barrelLen * 0.88],
            [L.rMuzzle * 1.18, L.barrelLen * 0.93],
            [L.rMuzzle * 1.18, L.barrelLen],
            [L.rMuzzle * 0.64, L.barrelLen],
            [L.rMuzzle * 0.56, L.barrelLen - 0.018 * S],
            [0, L.barrelLen - 0.020 * S]
        ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPts, 14), 0.14);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel', barrelGeo, matIron));
    barrelMesh.position.set(0, L.barrelY, L.breechZ);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Recessed Dark Bore Cavity (strictly inside muzzle face)
    const rBore = (hasFlaredMuzzle ? L.rFlared * 0.62 : L.rMuzzle * 0.56);
    const boreGeo = makeLatheProfile([
        [0, 0], [rBore, 0], [rBore, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const boreMesh = makeMesh('pistol_bore_cavity', boreGeo, matBore, false);
    boreMesh.position.set(0, L.barrelY, L.muzzleZ - 0.022 * S);
    boreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(boreMesh);
    boreGeo.dispose();

    // Breech Tang Plate & Rear Sight
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.052 * S, 0.005 * S, 2, 2.5), 0.14);
    const tangMesh = markNamedPart(makeMesh('pistol_breech_tang', tangGeo, matSteel));
    tangMesh.position.set(0, L.barrelY + 0.016 * S, L.breechZ - 0.016 * S);
    tangMesh.rotation.x = -0.18;
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Front Bead Sight (strictly behind muzzleZ for zero-obstruction bore corridor)
    const frontSightBaseGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    const frontSightBase = makeMesh('pistol_front_sight_base', frontSightBaseGeo, matBrass);
    const sightR = hasFlaredMuzzle ? L.rFlared * 0.88 : L.rMuzzle * 1.05;
    frontSightBase.position.set(0, L.barrelY + sightR + 0.004 * S, L.muzzleZ - 0.030 * S);
    animGroup.add(frontSightBase);
    frontSightBaseGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const frontSightBead = makeMesh('pistol_front_sight_bead', beadGeo, matBrass);
    frontSightBead.position.set(0, L.barrelY + sightR + 0.013 * S, L.muzzleZ - 0.030 * S);
    animGroup.add(frontSightBead);
    beadGeo.dispose();

    // Chunky Brass Barrel Bands & Forestock Nosecap
    const bandPositions = [L.breechZ + L.barrelLen * 0.38, L.forestockEndZ - 0.006 * S];
    for (const [idx, bz] of bandPositions.entries()) {
        const bandH = (idx === 0 ? 0.068 : 0.060) * S;
        const bandW = (idx === 0 ? 0.064 : 0.058) * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, bandH, 0.026 * S, 0.007 * S, 2, 2.5), 0.14);
        const band = markNamedPart(makeMesh(`pistol_barrel_band_${idx + 1}`, bandGeo, matBrass));
        band.position.set(0, L.barrelY - 0.009 * S, bz);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Signature Flintlock Mechanism (+X Hero Side)
    const lockPlatePts = [
        [-0.048 * S, -0.016 * S],
        [0.052 * S, -0.014 * S],
        [0.072 * S, 0.002 * S],
        [0.052 * S, 0.018 * S],
        [-0.032 * S, 0.020 * S],
        [-0.062 * S, 0.004 * S]
    ];
    const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPlatePts, 0.014 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const lockPlate = markNamedPart(makeMesh('pistol_lockplate', lockPlateGeo, matBrass));
    lockPlate.position.set(L.lockFaceX, L.lockY, L.lockZ);
    animGroup.add(lockPlate);
    lockPlateGeo.dispose();

    // Engraved Lockplate Filigree Decal (+X)
    const lockDecalMat = makeCanvasDecal('mat_flint_lock_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('pistol_lockplate_crest', lockPlate, lockDecalMat, [0.072 * S, 0.026 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Brass Priming Flash Pan + Ember Core Pivot
    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4), 0.12);
    const flashPan = markNamedPart(makeMesh('pistol_flash_pan', panGeo, matBrass));
    flashPan.position.set(L.lockFaceX + 0.014 * S, L.lockY + 0.014 * S, L.lockZ + 0.028 * S);
    animGroup.add(flashPan);
    panGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lockFaceX + 0.016 * S, L.lockY + 0.023 * S, L.lockZ + 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('pistol_pan_ember', emberGeo, matEmber, false));
    emberGeo.dispose();

    // Articulated Flintlock Hammer (Cock) Pivot (+X)
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [L.lockFaceX + 0.013 * S, L.lockY + 0.002 * S, L.lockZ - 0.018 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 35] }
    }));
    const hammerOffset = makeOffsetGroup(hammerPivot, 'hammer_offset', { rot: [-0.22, 0, 0] });

    const hammerPts = [
        [-0.014 * S, -0.014 * S],
        [0.014 * S, -0.010 * S],
        [0.008 * S, 0.018 * S],
        [-0.016 * S, 0.038 * S],
        [-0.008 * S, 0.064 * S],
        [0.024 * S, 0.056 * S],
        [0.018 * S, 0.040 * S],
        [0.000 * S, 0.036 * S],
        [-0.018 * S, 0.014 * S]
    ];
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hammerPts, 0.014 * S, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    hammerOffset.add(markNamedPart(makeMesh('pistol_hammer_arm', hammerGeo, matSteel)));
    hammerGeo.dispose();

    const jawScrewGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.006 * S, 0.022 * S], [0.012 * S, 0.026 * S], [0.012 * S, 0.034 * S], [0, 0.036 * S]
    ], 10);
    const jawScrew = makeMesh('pistol_hammer_jaw_screw', jawScrewGeo, matBrass);
    jawScrew.position.set(0, 0.048 * S, 0.004 * S);
    hammerOffset.add(jawScrew);
    jawScrewGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const flintMesh = makeMesh('pistol_flint_stone', flintGeo, matFlint);
    flintMesh.scale.set(0.75, 0.65, 1.35);
    flintMesh.position.set(0, 0.048 * S, 0.020 * S);
    hammerOffset.add(flintMesh);
    flintGeo.dispose();

    // Articulated Steel Frizzen / Battery Pivot (+X)
    const frizzenPivot = markNamedPart(mountPivotAtLocal('frizzen_pivot', animGroup, [L.lockFaceX + 0.014 * S, L.lockY + 0.018 * S, L.lockZ + 0.046 * S], {
        role: 'flintlock_frizzen', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 65] }
    }));
    const frizzenPts = [
        [-0.024 * S, -0.004 * S],
        [0.008 * S, -0.004 * S],
        [0.012 * S, 0.046 * S],
        [-0.004 * S, 0.056 * S],
        [-0.010 * S, 0.046 * S],
        [-0.002 * S, 0.008 * S],
        [-0.024 * S, 0.006 * S]
    ];
    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frizzenPts, 0.015 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.16);
    frizzenPivot.add(markNamedPart(makeMesh('pistol_frizzen_striker', frizzenGeo, matSteel)));
    frizzenGeo.dispose();

    // 4. Opposite Flank Counter-Lock Sideplate & Naval Belt Hook (-X Back 3/4 Detail)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.012 * S],
        [0.046 * S, -0.010 * S],
        [0.058 * S, 0.004 * S],
        [0.042 * S, 0.014 * S],
        [-0.040 * S, 0.015 * S],
        [-0.056 * S, 0.002 * S]
    ], 0.011 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const sidePlate = markNamedPart(makeMesh('pistol_sideplate', sidePlateGeo, matBrass));
    sidePlate.position.set(-L.lockFaceX, L.lockY, L.lockZ);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const beltHookGeo = makeTaperedTube([
        [-L.lockFaceX - 0.004 * S, L.lockY + 0.002 * S, L.lockZ + 0.028 * S],
        [-L.lockFaceX - 0.020 * S, L.lockY + 0.004 * S, L.lockZ - 0.012 * S],
        [-L.lockFaceX - 0.018 * S, L.lockY - 0.006 * S, L.lockZ - 0.068 * S],
        [-L.lockFaceX - 0.008 * S, L.lockY - 0.018 * S, L.lockZ - 0.092 * S]
    ], [0.008 * S, 0.008 * S, 0.007 * S, 0.005 * S], 14, 8, { profile: 'strap', aspect: 0.35 });
    const beltHook = markNamedPart(makeMesh('pistol_belt_hook', beltHookGeo, matSteel));
    animGroup.add(beltHook);
    beltHookGeo.dispose();

    // Domed Lock Bolts & Rivets on Both Sides
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const dz of [-0.032 * S, 0.034 * S]) {
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`pistol_lock_bolt_${sx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            bolt.position.set(sx * (L.lockFaceX + 0.008 * S), L.lockY + 0.001 * S, L.lockZ + dz);
            animGroup.add(bolt);
        }
    }
    rivetGeo.dispose();

    // 5. Trigger Guard Bow & Articulated Trigger
    const guardGeo = makeTaperedTube([
        [0, 0.002 * S, 0.012 * S],
        [0, -0.022 * S, 0.036 * S],
        [0, -0.016 * S, 0.088 * S],
        [0, 0.016 * S, 0.118 * S],
        [0, 0.048 * S, 0.132 * S]
    ], [0.010 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8, { profile: 'strap', aspect: 0.38 });
    const triggerGuard = markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matBrass));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.032 * S, 0.068 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 0] }
    }));
    const triggerGeo = makeTaperedTube([
        [0, 0.008 * S, 0],
        [0, -0.014 * S, -0.002 * S],
        [0, -0.030 * S, -0.012 * S]
    ], [0.0055 * S, 0.005 * S, 0.0038 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
    triggerPivot.add(markNamedPart(makeMesh('pistol_trigger', triggerGeo, matSteel)));
    triggerGeo.dispose();

    // 6. Optional Underbarrel Ramrod & Brass Thimbles (Structure Knob)
    if (hasRamrod) {
        const ramStartZ = 0.135 * S;
        const ramEndZ = L.muzzleZ - 0.018 * S;
        const ramLen = Math.max(0.08 * S, ramEndZ - ramStartZ);
        const ramY = L.barrelY - L.rBreech - 0.021 * S;

        const ramGeo = makeLatheProfile([
            [0, 0], [L.rRamrod * 0.85, 0], [L.rRamrod * 0.92, ramLen * 0.82],
            [L.rRamrod * 1.45, ramLen * 0.92], [L.rRamrod * 1.45, ramLen], [0, ramLen]
        ], 10);
        const ramMesh = markNamedPart(makeMesh('pistol_ramrod', ramGeo, matWood));
        ramMesh.position.set(0, ramY, ramStartZ);
        ramMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const ramTipGeo = makeLatheProfile([
            [0, 0], [L.rRamrod * 1.50, 0], [L.rRamrod * 1.58, 0.022 * S], [0, 0.024 * S]
        ], 10);
        const ramTip = makeMesh('pistol_ramrod_tip', ramTipGeo, matBrass);
        ramTip.position.set(0, ramY, ramEndZ - 0.022 * S);
        ramTip.rotation.x = Math.PI * 0.5;
        animGroup.add(ramTip);
        ramTipGeo.dispose();

        for (const [idx, pz] of [ramStartZ + ramLen * 0.25, ramStartZ + ramLen * 0.72].entries()) {
            const pipeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.12);
            const pipe = makeMesh(`pistol_ramrod_pipe_${idx + 1}`, pipeGeo, matBrass);
            pipe.position.set(0, ramY + 0.005 * S, pz);
            animGroup.add(pipe);
            pipeGeo.dispose();
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flintlock_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
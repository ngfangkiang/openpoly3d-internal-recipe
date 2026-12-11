// Asset: wooden_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Vinyl-Chibi Wooden Flail: Leather-Wrapped Grip -> Bolster & Turned Oak Haft -> Swivel Chain -> Ironbound Spiked Timber Head

export const meta = {
    id: 'wooden_flail',
    name: 'Wooden Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_chain', 'energy_core'],
    sceneTags: ['weapon', 'flail', 'wooden', 'medieval', 'mace', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.76, step: 0.06 },
        headSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.24, step: 0.08 },
        hasIronSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak War Flail', values: { woodFinish: 'oak', accentColor: '', haftLength: 0.58, headSize: 1.0, hasIronSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Peasant Thresher', values: { woodFinish: 'ash', accentColor: '', haftLength: 0.44, headSize: 0.80, hasIronSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Timber Flail', values: { woodFinish: 'walnut', accentColor: '', haftLength: 0.76, headSize: 1.24, hasIronSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Ward Flail', values: { woodFinish: 'walnut', accentColor: '#FF9E2C', haftLength: 0.62, headSize: 1.04, hasIronSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbound Cudgel Flail', values: { woodFinish: 'oak', accentColor: '#2F81F7', haftLength: 0.52, headSize: 1.16, hasIronSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oak_buckler_shield', 'iron_morningstar_mace', 'militia_wooden_club', 'forged_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'ash'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.76, 0.58);
    const headSize = clamp(options.headSize, 0.80, 1.24, 1.0);
    const hasIronSpikes = options.hasIronSpikes !== undefined ? Boolean(options.hasIronSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ woodFinish, accentColor, haftLength, headSize, hasIronSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasIronSpikes ? 'epic' : 'rare'
    });

    const PALETTES = {
        oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#454D57', brass: '#D4A24C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        walnut: { wood: '#6B442A', woodDark: '#472B1A', iron: '#3A414A', brass: '#C8923E', grip: '#3E271A', tassel: '#8E2D38', glow: '#FF6B2B' },
        ash: { wood: '#B98D5A', woodDark: '#855E36', iron: '#56606C', brass: '#DFB35B', grip: '#6C492C', tassel: '#3B8C5A', glow: '#F2C14E' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        bolsterW: 0.156 * S,
        bolsterH: 0.068 * S,
        bolsterThickX: 0.062 * S,
        haftLen: haftLength * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.034 * S,
        chainLinks: 5,
        chainLinkLen: (0.064 + 0.010 * headSize) * S,
        chainLinkW: 0.034 * S,
        rChainWire: 0.0085 * S,
        headLen: 0.215 * headSize * S,
        rHead: 0.088 * headSize * S,
        rSpikeBase: 0.017 * headSize * S,
        spikeLen: 0.044 * headSize * S
    });

    const matWood = makeMat('mat_flail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_flail_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_flail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_flail_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWard = makeMat('mat_flail_ward', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_wood) matByName.mat_flail_wood.color.set(p.wood);
        if (matByName.mat_flail_wood_dark) matByName.mat_flail_wood_dark.color.set(p.woodDark);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_brass) matByName.mat_flail_brass.color.set(p.brass);
        if (matByName.mat_flail_grip) matByName.mat_flail_grip.color.set(p.grip);
        if (matByName.mat_flail_tassel) matByName.mat_flail_tassel.color.set(p.tassel);
        if (matByName.mat_flail_ward) {
            matByName.mat_flail_ward.color.set(g);
            setDayEmissive(matByName.mat_flail_ward, g, 0.25);
            setNightEmissive(matByName.mat_flail_ward, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterY = gripRes.topY + 0.022 * S;
    const hw = L.bolsterW * 0.5;
    const bh = L.bolsterH * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.008 * S], [-hw * 0.72, -bh], [0, -bh * 1.12],
        [hw * 0.72, -bh], [hw, 0.008 * S], [hw * 0.82, bh],
        [hw * 0.34, bh * 0.88], [0, bh * 1.18], [-hw * 0.34, bh * 0.88], [-hw * 0.82, bh]
    ], L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('flail_bolster', bolsterGeo, matIron));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flail_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.26 });
    mountSurfaceDecal('flail_bolster_crest_l', bolsterMesh, crestMat, [0.052 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('flail_bolster_crest_r', bolsterMesh, crestMat, [0.052 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const wardBezel = makeMesh('flail_ward_bezel', bezelGeo, matBrass);
    wardBezel.position.set(0, bolsterY + 0.002 * S, hw - 0.004 * S);
    animGroup.add(wardBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.002 * S, hw + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('flail_ward_gem', wardGeo, matWard, false));
    wardGeo.dispose();

    const haftBaseY = bolsterY + 0.016 * S;
    const haftTopY = haftBaseY + L.haftLen;
    const haftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 1.12, 0.004 * S],
        [L.rShaftBot * 1.05, L.haftLen * 0.08],
        [L.rShaftBot * 0.96, L.haftLen * 0.30],
        [L.rShaftBot * 1.08, L.haftLen * 0.58],
        [L.rShaftTop * 0.96, L.haftLen * 0.82],
        [L.rShaftTop * 1.06, L.haftLen * 0.94],
        [L.rShaftTop * 0.90, L.haftLen],
        [0, L.haftLen]
    ], 14, null, 38);
    const haftMesh = markNamedPart(makeMesh('flail_wood_haft', haftGeo, matWood));
    haftMesh.position.set(0, haftBaseY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const ferruleSpecs = [
        { name: 'flail_ferrule_low', y: haftBaseY + L.haftLen * 0.24, r: L.rShaftBot * 1.09, h: 0.036 * S },
        { name: 'flail_ferrule_high', y: haftBaseY + L.haftLen * 0.72, r: L.rShaftTop * 0.98, h: 0.042 * S }
    ];
    for (const f of ferruleSpecs) {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -f.h * 0.5],
            [f.r, -f.h * 0.5],
            [f.r + 0.0055 * S, -f.h * 0.34],
            [f.r + 0.0055 * S, f.h * 0.34],
            [f.r, f.h * 0.5],
            [0, f.h * 0.5]
        ], 14), 0.10);
        const fMesh = makeMesh(f.name, fGeo, matIron);
        fMesh.position.set(0, f.y, 0);
        animGroup.add(fMesh);
        fGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const riv = makeMesh(`${f.name}_rivet_${i}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * (f.r + 0.005 * S), f.y, Math.sin(ang) * (f.r + 0.005 * S));
            animGroup.add(riv);
        }
    }

    const capH = 0.068 * S;
    const capR = L.rShaftTop + 0.007 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [capR, 0],
        [capR + 0.004 * S, capH * 0.18],
        [capR + 0.004 * S, capH * 0.62],
        [capR * 0.82, capH * 0.88],
        [capR * 0.55, capH],
        [0, capH]
    ], 14), 0.12);
    const capMesh = markNamedPart(makeMesh('flail_top_cap', capGeo, matIron));
    capMesh.position.set(0, haftTopY - 0.032 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const riv = makeMesh(`flail_cap_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (capR + 0.004 * S), haftTopY - 0.006 * S, Math.sin(ang) * (capR + 0.004 * S));
        animGroup.add(riv);
    }

    const swivelBaseY = haftTopY + 0.026 * S;
    const swivelPivot = markNamedPart(mountPivotAtLocal('flail_swivel_pivot', animGroup, [0, swivelBaseY, 0], {
        role: 'swivel_hinge', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.012 * S], [0.024 * S, -0.012 * S],
        [0.028 * S, 0.044 * S], [0.014 * S, 0.056 * S],
        [-0.014 * S, 0.056 * S], [-0.028 * S, 0.044 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const yokeMesh = makeMesh('flail_swivel_yoke', yokeGeo, matIron);
    swivelPivot.add(yokeMesh);
    yokeGeo.dispose();

    const boltGeo = makeRoundedBox(0.050 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const boltMesh = makeMesh('flail_swivel_bolt', boltGeo, matBrass);
    boltMesh.position.set(0, 0.036 * S, 0);
    swivelPivot.add(boltMesh);
    boltGeo.dispose();

    const swivelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0075 * S, 8, 14);
    const swivelRing = makeMesh('flail_swivel_ring', swivelRingGeo, matIron);
    swivelRing.position.set(0, 0.052 * S, 0);
    swivelPivot.add(swivelRing);
    swivelRingGeo.dispose();

    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', swivelPivot, [0, 0.064 * S, 0], {
        role: 'pendulum_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-85, 85], z: [-85, 85] }
    }));
    const chainPoseOffset = makeOffsetGroup(chainPivot, 'chain_pose_offset', { rot: [2.22, 0, 0] });

    const linkHalfL = L.chainLinkLen * 0.5;
    const linkHalfW = L.chainLinkW * 0.5;
    const linkStep = L.chainLinkLen * 0.64;
    const linkPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        linkPts.push([0, Math.cos(a) * linkHalfL, Math.sin(a) * linkHalfW]);
    }
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, L.rChainWire, 16, 8, { closed: true, profile: 'round' }), 0.10);
    for (let i = 0; i < L.chainLinks; i++) {
        const link = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, matIron);
        link.position.set(0, (i + 0.5) * linkStep, 0);
        link.rotation.y = (i % 2) * (Math.PI * 0.5);
        chainPoseOffset.add(link);
    }
    linkGeo.dispose();

    const chainEndY = L.chainLinks * linkStep + linkHalfL * 0.45;
    const flailHeadPivot = markNamedPart(mountPivotAtLocal('flail_head_pivot', chainPoseOffset, [0, chainEndY, 0], {
        role: 'flail_striker', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));

    const headEyeGeo = new THREE.TorusGeometry(0.020 * S, 0.0075 * S, 8, 14);
    const headEye = makeMesh('flail_head_eyelet', headEyeGeo, matIron);
    headEye.position.set(0, 0.008 * S, 0);
    headEye.rotation.y = Math.PI * 0.5;
    flailHeadPivot.add(headEye);
    headEyeGeo.dispose();

    const headBaseY = 0.020 * S;
    const eyePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rHead * 0.58, -0.008 * S],
        [L.rHead * 0.64, 0.012 * S],
        [L.rHead * 0.48, 0.024 * S],
        [0, 0.024 * S]
    ], 12), 0.10);
    const eyePlate = makeMesh('flail_head_eye_plate', eyePlateGeo, matIron);
    eyePlate.position.set(0, headBaseY, 0);
    flailHeadPivot.add(eyePlate);
    eyePlateGeo.dispose();

    const woodHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHead * 0.62, 0.006 * S],
        [L.rHead * 0.88, L.headLen * 0.18],
        [L.rHead, L.headLen * 0.42],
        [L.rHead * 0.98, L.headLen * 0.64],
        [L.rHead * 0.84, L.headLen * 0.86],
        [L.rHead * 0.56, L.headLen - 0.006 * S],
        [0, L.headLen]
    ], 12, null, 34), 0.08);
    const woodHeadMesh = markNamedPart(makeMesh('flail_wood_head', woodHeadGeo, matWood));
    woodHeadMesh.position.set(0, headBaseY, 0);
    flailHeadPivot.add(woodHeadMesh);
    woodHeadGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * headSize * S, L.headLen * 0.78, 0.012 * S, 0.004 * S, 2, 2.3), 0.08);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const strap = makeMesh(`flail_head_strap_${i}`, strapGeo, matIron);
        const rStrap = L.rHead * 0.98;
        strap.position.set(Math.sin(ang) * rStrap, headBaseY + L.headLen * 0.50, Math.cos(ang) * rStrap);
        strap.rotation.y = ang;
        flailHeadPivot.add(strap);
    }
    strapGeo.dispose();

    const hoopSpecs = [
        { name: 'flail_head_hoop_bot', y: headBaseY + L.headLen * 0.24, r: L.rHead * 0.94 },
        { name: 'flail_head_hoop_top', y: headBaseY + L.headLen * 0.76, r: L.rHead * 0.92 }
    ];
    for (const hp of hoopSpecs) {
        const hpH = 0.028 * headSize * S;
        const hpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hpH * 0.5],
            [hp.r, -hpH * 0.5],
            [hp.r + 0.010 * S, -hpH * 0.34],
            [hp.r + 0.010 * S, hpH * 0.34],
            [hp.r, hpH * 0.5],
            [0, hpH * 0.5]
        ], 12), 0.12);
        const hpMesh = makeMesh(hp.name, hpGeo, matIron);
        hpMesh.position.set(0, hp.y, 0);
        flailHeadPivot.add(hpMesh);
        hpGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const riv = makeMesh(`${hp.name}_rivet_${i}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * (hp.r + 0.010 * S), hp.y, Math.sin(ang) * (hp.r + 0.010 * S));
            flailHeadPivot.add(riv);
        }
    }

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rHead * 0.62, -0.012 * S],
        [L.rHead * 0.56, 0.008 * S],
        [L.rHead * 0.36, 0.020 * S],
        [0, 0.024 * S]
    ], 12), 0.12);
    const crownCap = makeMesh('flail_head_crown_cap', crownCapGeo, matIron);
    crownCap.position.set(0, headBaseY + L.headLen, 0);
    flailHeadPivot.add(crownCap);
    crownCapGeo.dispose();

    if (hasIronSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.016 * S],
            [L.rSpikeBase * 1.15, -0.012 * S],
            [L.rSpikeBase * 1.25, 0.004 * S],
            [L.rSpikeBase * 0.85, 0.010 * S],
            [L.rSpikeBase * 0.32, L.spikeLen * 0.76],
            [0, L.spikeLen]
        ], 6)), 0.15);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const sp = makeMesh(`flail_spike_mid_${i}`, spikeGeo, matIron);
            sp.position.set(Math.sin(ang) * (L.rHead * 0.96), headBaseY + L.headLen * 0.50, Math.cos(ang) * (L.rHead * 0.96));
            sp.rotation.set(Math.PI * 0.5, 0, -ang);
            flailHeadPivot.add(sp);
        }
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const sp = makeMesh(`flail_spike_upper_${i}`, spikeGeo, matIron);
            sp.position.set(Math.sin(ang) * (L.rHead * 0.82), headBaseY + L.headLen * 0.82, Math.cos(ang) * (L.rHead * 0.82));
            sp.rotation.set(Math.PI * 0.36, 0, -ang);
            flailHeadPivot.add(sp);
        }
        const finialSpike = makeMesh('flail_spike_finial', spikeGeo, matIron);
        finialSpike.position.set(0, headBaseY + L.headLen + 0.014 * S, 0);
        finialSpike.scale.set(1.18, 1.28, 1.18);
        flailHeadPivot.add(finialSpike);
        spikeGeo.dispose();
    }

    rivetGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('flail_pommel_ring', pommelRingGeo, matIron);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('flail_wrist_tassel', [
        [0, 0, 0], [0.008 * S, -0.064 * S, -0.010 * S], [0.014 * S, -0.135 * S, -0.016 * S]
    ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const headTipY = headBaseY + L.headLen + (hasIronSpikes ? L.spikeLen * 1.28 + 0.014 * S : 0.024 * S);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', flailHeadPivot, [0, headTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider([gripRes.group, bolsterMesh, haftMesh, capMesh], {
        name: 'col_flail_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(flailHeadPivot, {
        name: 'col_flail_head', type: 'sphere', parentNode: flailHeadPivot, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: steel_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed forged steel scythe with curved ashwood snath, honed crescent edge, collar core, and skinned pommel tassel.

export const meta = {
    id: 'steel_scythe',
    name: 'Steel Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.82, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'steel', 'polearm', 'reaper', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_steel', options: ['forged_steel', 'dark_iron', 'gilded_reaper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.08 },
        bladeReach: { type: 'number', group: 'proportion', default: 0.66, min: 0.50, max: 0.82, step: 0.08 },
        hasBackSpike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Steel Scythe', values: { finish: 'forged_steel', accentColor: '', haftLength: 1.56, bladeReach: 0.66, hasBackSpike: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Harvester Hand-Scythe', values: { finish: 'forged_steel', accentColor: '', haftLength: 1.28, bladeReach: 0.50, hasBackSpike: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Gilded Reaper', values: { finish: 'gilded_reaper', accentColor: '', haftLength: 1.84, bladeReach: 0.82, hasBackSpike: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Night Scythe', values: { finish: 'dark_iron', accentColor: '#00E5FF', haftLength: 1.64, bladeReach: 0.74, hasBackSpike: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ashen Crescent Polearm', values: { finish: 'dark_iron', accentColor: '#FF9E2C', haftLength: 1.44, bladeReach: 0.74, hasBackSpike: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['reaper_hooded_cloak', 'iron_war_halberd', 'soul_lantern_staff', 'forged_steel_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_steel', 'dark_iron', 'gilded_reaper'], 'forged_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 1.28, 1.84, 1.56);
    const bladeReach = clamp(options.bladeReach, 0.50, 0.82, 0.66);
    const hasBackSpike = options.hasBackSpike !== undefined ? Boolean(options.hasBackSpike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, haftLength, bladeReach, hasBackSpike, nightMode, scale: S });

    const rarityMap = { forged_steel: 'rare', dark_iron: 'epic', gilded_reaper: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        forged_steel: {
            blade: '#B8C4D0', edge: '#DCE6F0', collar: '#3A414A', brass: '#C49A4A',
            wood: '#7E5432', leather: '#4B3120', cloth: '#C93B4B', glow: '#38BDF8'
        },
        dark_iron: {
            blade: '#5C6573', edge: '#A6B5C6', collar: '#282E36', brass: '#7E8794',
            wood: '#4A382B', leather: '#33241C', cloth: '#6D3B8E', glow: '#00E5FF'
        },
        gilded_reaper: {
            blade: '#CFD9E4', edge: '#EEF5FB', collar: '#343942', brass: '#D4A24C',
            wood: '#5E3A22', leather: '#4D2C1D', cloth: '#B82E3D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLen = haftLength * S;
    const yBottom = -haftLen * 0.42;
    const yHead = haftLen * 0.56;
    const offhandY = haftLen * 0.25;
    const offhandZ = -0.012 * S;
    const reach = bladeReach * S;

    const L = strictLayout({
        S,
        haftLen,
        yBottom,
        yHead,
        offhandY,
        offhandZ,
        reach,
        hasBackSpike,
        rShaft: 0.025 * S,
        rGrip: 0.028 * S,
        collarThickX: 0.086 * S,
        bladeThickX: 0.044 * S,
        bladeTipY: yHead - 0.175 * S,
        bladeTipZ: reach * 1.03
    });

    const matBlade = makeMat('mat_scythe_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_scythe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCollar = makeMat('mat_scythe_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_scythe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_scythe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_scythe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scythe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_edge) matByName.mat_scythe_edge.color.set(p.edge);
        if (matByName.mat_scythe_collar) matByName.mat_scythe_collar.color.set(p.collar);
        if (matByName.mat_scythe_brass) matByName.mat_scythe_brass.color.set(p.brass);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.wood);
        if (matByName.mat_scythe_leather) matByName.mat_scythe_leather.color.set(p.leather);
        if (matByName.mat_scythe_cloth) matByName.mat_scythe_cloth.color.set(p.cloth);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.32);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.45);
        }
    });

    // ---- 1. Ergonomic Snath Haft & Dual Leather Wraps ----
    const snathPts = [
        [0, L.yBottom, 0.024 * S],
        [0, L.yBottom * 0.55, 0.008 * S],
        [0, -0.14 * S, 0],
        [0, 0, 0],
        [0, 0.14 * S, 0],
        [0, L.offhandY - 0.10 * S, L.offhandZ],
        [0, L.offhandY + 0.10 * S, L.offhandZ],
        [0, L.yHead - 0.12 * S, 0.002 * S],
        [0, L.yHead + 0.02 * S, 0]
    ];
    const snathRadii = [
        L.rShaft * 1.05, L.rShaft * 0.96, L.rShaft, L.rShaft * 1.04,
        L.rShaft, L.rShaft * 1.02, L.rShaft * 1.04, L.rShaft * 1.18, L.rShaft * 1.25
    ];
    const haftGeo = makeTaperedTube(snathPts, snathRadii, 28, 12, { capEnds: true });
    const haftMesh = markNamedPart(makeMesh('scythe_snath_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip, -0.125 * S, 0.125 * S, {
        turns: 6, samples: 72, thickness: 0.007 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
    });
    const mainWrap = markNamedPart(makeMesh('scythe_grip_wrap_main', mainWrapGeo, matLeather));
    animGroup.add(mainWrap);
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 5, samples: 60, thickness: 0.007 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offWrap = markNamedPart(makeMesh('scythe_offhand_wrap', offWrapGeo, matLeather));
    offWrap.position.set(0, 0, L.offhandZ);
    animGroup.add(offWrap);
    offWrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGrip * 1.18, -0.018 * S], [L.rGrip * 1.36, -0.008 * S],
        [L.rGrip * 1.36, 0.008 * S], [L.rGrip * 1.18, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const ferruleMounts = [
        ['scythe_grip_ferrule_bot', -0.135 * S, 0],
        ['scythe_grip_ferrule_top', 0.135 * S, 0],
        ['scythe_offhand_ferrule_bot', L.offhandY - 0.105 * S, L.offhandZ],
        ['scythe_offhand_ferrule_top', L.offhandY + 0.105 * S, L.offhandZ]
    ];
    for (const [fName, fy, fz] of ferruleMounts) {
        const fMesh = makeMesh(fName, ferruleGeo, matBrass);
        fMesh.position.set(0, fy, fz);
        animGroup.add(fMesh);
    }
    ferruleGeo.dispose();

    // ---- 2. Weighted Pommel & Skinned Tassel ----
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.092 * S], [0.018 * S, -0.088 * S], [0.044 * S, -0.056 * S],
        [0.050 * S, -0.022 * S], [0.036 * S, 0.012 * S], [0.030 * S, 0.034 * S], [0, 0.034 * S]
    ], 12), 0.12);
    const pommelMesh = markNamedPart(makeMesh('scythe_pommel_cap', pommelGeo, matCollar));
    pommelMesh.position.set(0, L.yBottom - 0.012 * S, 0.024 * S);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const pommelFinial = makeMesh('scythe_pommel_finial', finialGeo, matBrass);
    pommelFinial.position.set(0, L.yBottom - 0.104 * S, 0.024 * S);
    animGroup.add(pommelFinial);
    finialGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('scythe_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, L.yBottom - 0.118 * S, 0.024 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBottom - 0.126 * S, 0.024 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scythe_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.145 * S, -0.018 * S]
    ], [0.016 * S, 0.024 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // ---- 3. Forged Neck Collar, Ricasso Block & Crest Decals ----
    const neckGeo = makeLatheProfile([
        [0, -0.048 * S], [0.036 * S, -0.048 * S], [0.046 * S, -0.015 * S],
        [0.052 * S, 0.028 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    const neckCollar = markNamedPart(makeMesh('scythe_neck_collar', neckGeo, matBrass));
    neckCollar.position.set(0, L.yHead - 0.165 * S, 0.002 * S);
    animGroup.add(neckCollar);
    neckGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.86, 0.105 * S, 0.102 * S, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('scythe_ricasso_block', ricassoGeo, matCollar));
    ricasso.position.set(0, L.yHead - 0.095 * S, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scythe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.collar;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.56, h * 0.50, w * 0.28, Math.PI * 0.65, Math.PI * 1.48);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.22);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.78);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('scythe_crest_decal_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('scythe_crest_decal_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // ---- 4. Chunky Head Socket Collar, Medallions & Core Energy Gem ----
    const headSocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, -0.056 * S],
        [0.068 * S, -0.048 * S],
        [0.105 * S, 0.012 * S],
        [0.072 * S, 0.078 * S],
        [-0.018 * S, 0.088 * S],
        [-0.078 * S, 0.042 * S]
    ], L.collarThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const headSocket = markNamedPart(makeMesh('scythe_head_socket', headSocketGeo, matCollar));
    headSocket.position.set(0, L.yHead, 0);
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.054 * S, 0.022 * S],
        [0.038 * S, 0.052 * S], [0.016 * S, 0.078 * S], [0, 0.088 * S]
    ], 12), 0.12);
    const headCrown = markNamedPart(makeMesh('scythe_head_crown', crownGeo, matBrass));
    headCrown.position.set(0, L.yHead + 0.072 * S, -0.006 * S);
    animGroup.add(headCrown);
    crownGeo.dispose();

    const bezelGeo = makeBeveledExtrude([
        [0, -0.044 * S], [0.042 * S, 0], [0, 0.044 * S], [-0.042 * S, 0]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`scythe_head_medallion_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.collarThickX * 0.5 + 0.004 * S), L.yHead + 0.012 * S, 0.008 * S);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yHead + 0.012 * S, 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    gemGeo.scale(1.42, 0.92, 0.92);
    corePivot.add(makeMesh('scythe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // ---- 5. Sweeping Crescent Steel Blade, Honed Inner Edge & Dorsal Spine ----
    const bladeGroup = markNamedPart(K.makeGroup('scythe_blade_assembly'));
    bladeGroup.position.set(0, L.yHead, 0);
    animGroup.add(bladeGroup);

    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.026 * S],
        [L.reach * 0.28, 0.022 * S],
        [L.reach * 0.58, 0.008 * S],
        [L.reach * 0.84, -0.095 * S],
        [L.reach * 1.00, -0.155 * S],
        [L.reach * 0.80, 0.032 * S],
        [L.reach * 0.52, 0.118 * S],
        [L.reach * 0.22, 0.115 * S],
        [-0.018 * S, 0.045 * S]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    bladeGroup.add(markNamedPart(makeMesh('scythe_blade_body', bladeBodyGeo, matBlade)));
    bladeBodyGeo.dispose();

    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.055 * S, -0.016 * S],
        [L.reach * 0.30, 0.002 * S],
        [L.reach * 0.60, -0.022 * S],
        [L.reach * 0.86, -0.125 * S],
        [L.reach * 1.03, -0.175 * S],
        [L.reach * 0.85, -0.035 * S],
        [L.reach * 0.56, 0.055 * S],
        [L.reach * 0.26, 0.062 * S],
        [0.055 * S, 0.026 * S]
    ], L.bladeThickX * 0.60, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
    bladeGroup.add(markNamedPart(makeMesh('scythe_blade_edge', bladeEdgeGeo, matEdge)));
    bladeEdgeGeo.dispose();

    const bladeSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, 0.048 * S],
        [L.reach * 0.24, 0.092 * S],
        [L.reach * 0.52, 0.095 * S],
        [L.reach * 0.76, 0.024 * S],
        [L.reach * 0.80, 0.044 * S],
        [L.reach * 0.53, 0.132 * S],
        [L.reach * 0.21, 0.128 * S],
        [0.010 * S, 0.078 * S]
    ], L.bladeThickX * 1.24, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    bladeGroup.add(markNamedPart(makeMesh('scythe_blade_spine', bladeSpineGeo, matCollar)));
    bladeSpineGeo.dispose();

    const clampStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.092 * S, 0.118 * S, 0.006 * S, 2, 2.5));
    const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`scythe_blade_clamp_${sx > 0 ? 'l' : 'r'}`, clampStrapGeo, matBrass);
        strap.position.set(sx * (L.bladeThickX * 0.5 + 0.012 * S), 0.036 * S, 0.072 * S);
        bladeGroup.add(strap);

        const bolt = makeMesh(`scythe_tang_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matEdge);
        bolt.position.set(sx * (L.bladeThickX * 0.5 + 0.021 * S), 0.036 * S, 0.098 * S);
        bladeGroup.add(bolt);
    }
    clampStrapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const rivetCoords = [
        [0.042 * S, 0.052 * S],
        [-0.036 * S, 0.048 * S]
    ];
    for (const sx of [-1, 1]) {
        for (const [idx, [ry, rz]] of rivetCoords.entries()) {
            const riv = makeMesh(`scythe_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.collarThickX * 0.5 + 0.003 * S), L.yHead + ry, rz);
            animGroup.add(riv);
        }
    }

    // ---- 6. Optional Rear Forged Counter-Spike ----
    if (L.hasBackSpike) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.048 * S, -0.018 * S],
            [-0.145 * S, 0.016 * S],
            [-0.215 * S, 0.058 * S],
            [-0.135 * S, 0.052 * S],
            [-0.048 * S, 0.044 * S]
        ], L.bladeThickX * 0.82, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const backSpike = markNamedPart(makeMesh('scythe_back_spike', spikeGeo, matBlade));
        backSpike.position.set(0, L.yHead + 0.010 * S, 0);
        animGroup.add(backSpike);
        spikeGeo.dispose();

        const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.78, 0.062 * S, 0.048 * S, 0.010 * S, 2, 2.5));
        const backBracket = makeMesh('scythe_back_collar', backBracketGeo, matBrass);
        backBracket.position.set(0, L.yHead + 0.022 * S, -0.072 * S);
        animGroup.add(backBracket);
        backBracketGeo.dispose();

        for (const sx of [-1, 1]) {
            const bRiv = makeMesh(`scythe_back_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matEdge);
            bRiv.position.set(sx * (L.collarThickX * 0.40), L.yHead + 0.022 * S, -0.076 * S);
            animGroup.add(bRiv);
        }
    }
    boltGeo.dispose();
    rivetGeo.dispose();

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY, L.bladeTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([haftMesh, pommelMesh, headSocket], { name: 'col_scythe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(bladeGroup, { name: 'col_scythe_blade', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
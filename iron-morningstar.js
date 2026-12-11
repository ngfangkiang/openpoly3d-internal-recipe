// Asset: iron_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged iron morningstar with faceted spikes, reinforced oak shaft, ember cage core, and skinned pommel tassel.

export const meta = {
    id: 'iron_morningstar',
    name: 'Iron Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'iron', 'medieval', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.72, step: 0.04 },
        spikeDensity: { type: 'select', group: 'structure', default: 'standard', options: ['spartan', 'standard', 'brutal'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Morningstar', values: { rarity: 'rare', accentColor: '', shaftLength: 0.54, spikeDensity: 'standard', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Spiked Mace', values: { rarity: 'common', accentColor: '', shaftLength: 0.40, spikeDensity: 'spartan', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Warlord Greatmorningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, spikeDensity: 'brutal', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Nightmace', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.58, spikeDensity: 'standard', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Crusher', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.48, spikeDensity: 'brutal', hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['aegis_kite_shield', 'forged_battle_axe', 'iron_war_hammer', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.40, 0.72, 0.54);
    const spikeDensity = pick(options.spikeDensity, ['spartan', 'standard', 'brutal'], 'standard');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, spikeDensity, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4B525C', steel: '#A8B3BF', brass: '#8D7C68', wood: '#7A5434', grip: '#4A3222', tassel: '#6E5A4B', glow: '#E69A3A' },
        rare: { iron: '#3E4652', steel: '#BCC7D4', brass: '#C89644', wood: '#6E4726', grip: '#4E311E', tassel: '#B23A42', glow: '#FF7A1A' },
        epic: { iron: '#343848', steel: '#C2CCE0', brass: '#9E7BB5', wood: '#583A28', grip: '#3A2634', tassel: '#7C4DB8', glow: '#FF6B00' },
        legendary: { iron: '#2F3540', steel: '#DCE4EE', brass: '#D8A64A', wood: '#5E381E', grip: '#4D2B1A', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);
    const weatheringPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.031 * S,
        rBolster: 0.056 * S,
        cageH: 0.094 * S,
        rCageBot: 0.056 * S,
        rCageTop: 0.068 * S,
        rHead: (spikeDensity === 'brutal' ? 0.132 : spikeDensity === 'spartan' ? 0.118 : 0.126) * S,
        crownSpikeLen: 0.138 * S,
        rCrownBase: 0.038 * S,
        spikeLen: (spikeDensity === 'brutal' ? 0.105 : 0.098) * S,
        rSpikeBase: 0.030 * S
    });

    const matIron = makeMat('mat_ms_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: weatheringPreset
    });
    const matSteel = makeMat('mat_ms_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: weatheringPreset
    });
    const matBrass = makeMat('mat_ms_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_ms_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_ms_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_ms_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ms_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ms_iron) matByName.mat_ms_iron.color.set(p.iron);
        if (matByName.mat_ms_steel) matByName.mat_ms_steel.color.set(p.steel);
        if (matByName.mat_ms_brass) matByName.mat_ms_brass.color.set(p.brass);
        if (matByName.mat_ms_wood) matByName.mat_ms_wood.color.set(p.wood);
        if (matByName.mat_ms_grip) matByName.mat_ms_grip.color.set(p.grip);
        if (matByName.mat_ms_tassel) matByName.mat_ms_tassel.color.set(p.tassel);
        if (matByName.mat_ms_ember) {
            matByName.mat_ms_ember.color.set(g);
            setDayEmissive(matByName.mat_ms_ember, g, 0.32);
            setNightEmissive(matByName.mat_ms_ember, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted lower bolster collar + front forge-guild escutcheon decal
    const bolsterY = gripRes.topY + 0.016 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rGrip * 1.18, -0.026 * S],
        [L.rBolster * 0.88, -0.014 * S],
        [L.rBolster, 0.0],
        [L.rBolster * 0.92, 0.016 * S],
        [L.rShaftBot * 1.38, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(12, 8)), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('morningstar_bolster', bolsterGeo, matIron));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('morningstar_bolster_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, bolsterY + 0.004 * S, L.rBolster - 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_ms_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 12;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.20, h * 0.5 + Math.sin(a) * h * 0.20);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('morningstar_forge_crest', plaqueMesh, crestMat, [0.036 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Tapered oak shaft + mid-shaft forged band + 4 riveted iron langets
    const shaftBotY = bolsterY + 0.012 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const rShaftMid = (L.rShaftBot + L.rShaftTop) * 0.5;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.06, L.shaftLen * 0.32],
        [rShaftMid * 1.04, L.shaftLen * 0.65],
        [L.rShaftTop, L.shaftLen],
        [0, L.shaftLen]
    ], lodSeg(14, 8));
    const shaftMesh = markNamedPart(makeMesh('morningstar_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandY = shaftBotY + L.shaftLen * 0.50;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [rShaftMid + 0.014 * S, -0.020 * S],
        [rShaftMid + 0.018 * S, 0],
        [rShaftMid + 0.014 * S, 0.020 * S],
        [0, 0.024 * S]
    ], lodSeg(12, 8)), 0.12);
    const midBandMesh = markNamedPart(makeMesh('morningstar_mid_band', midBandGeo, matBrass));
    midBandMesh.position.set(0, midBandY, 0);
    animGroup.add(midBandMesh);
    midBandGeo.dispose();

    const langetLen = L.shaftLen - 0.020 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, langetLen, 0.014 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const langetAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (let i = 0; i < langetAngles.length; i++) {
        const ang = langetAngles[i];
        const rPlace = rShaftMid + 0.002 * S;
        const lx = Math.sin(ang) * rPlace;
        const lz = Math.cos(ang) * rPlace;
        const strap = makeMesh(`shaft_langet_${i}`, langetGeo, matIron);
        strap.position.set(lx, shaftBotY + L.shaftLen * 0.50, lz);
        strap.rotation.y = ang;
        animGroup.add(strap);

        for (const [ri, frac] of [0.24, 0.76].entries()) {
            const rOut = rPlace + 0.0075 * S;
            const riv = makeMesh(`langet_rivet_${i}_${ri}`, rivetGeo, matBrass);
            riv.position.set(Math.sin(ang) * rOut, shaftBotY + L.shaftLen * frac, Math.cos(ang) * rOut);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();
    rivetGeo.dispose();

    // 4. Windowed ember-core iron cage + spinning core_pivot
    const cageBotY = shaftTopY - 0.014 * S;
    const cageTopY = cageBotY + L.cageH;
    const cageBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rShaftTop * 1.15, -0.018 * S],
        [L.rCageBot, 0.0],
        [L.rCageBot * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 8), 0.14);
    const cageBotMesh = markNamedPart(makeMesh('morningstar_cage_base', cageBotGeo, matIron));
    cageBotMesh.position.set(0, cageBotY, 0);
    animGroup.add(cageBotMesh);
    cageBotGeo.dispose();

    const cageTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCageTop * 0.88, -0.018 * S],
        [L.rCageTop, 0.002 * S],
        [L.rCageTop * 1.06, 0.022 * S],
        [0, 0.022 * S]
    ], 8), 0.14);
    const cageTopMesh = markNamedPart(makeMesh('morningstar_cage_cup', cageTopGeo, matBrass));
    cageTopMesh.position.set(0, cageTopY, 0);
    animGroup.add(cageTopMesh);
    cageTopGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.sin(ang) * L.rCageBot * 0.82, cageBotY + 0.004 * S, Math.cos(ang) * L.rCageBot * 0.82];
        const pB = [Math.sin(ang) * L.rCageTop * 0.82, cageTopY - 0.004 * S, Math.cos(ang) * L.rCageTop * 0.82];
        makeStrutBetween(`cage_strut_${i}`, pA, pB, 0.010 * S, matIron, {
            embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cageBotY + L.cageH * 0.50, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.14);
    corePivot.add(makeMesh('morningstar_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 5. Forged iron morningstar orb + riveted iron reinforcement bands
    const headCenterY = cageTopY + L.rHead * 0.88;
    const orbSeg = lodSeg(14, 10);
    const orbPairs = [];
    for (let i = 0; i <= orbSeg; i++) {
        const t = i / orbSeg;
        const phi = -Math.PI * 0.5 + t * Math.PI;
        const r = Math.cos(phi) * L.rHead;
        const y = Math.sin(phi) * L.rHead * 1.02;
        orbPairs.push([i === 0 || i === orbSeg ? 0 : Math.max(0.001 * S, r), y]);
    }
    const orbGeo = bakeConvexEdgeHighlight(makeLatheProfile(orbPairs, lodSeg(16, 12)), 0.10);
    const orbMesh = markNamedPart(makeMesh('morningstar_iron_orb', orbGeo, matIron));
    orbMesh.position.set(0, headCenterY, 0);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const eqBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHead * 0.985, 0.015 * S, 8, lodSeg(18, 12)), 0.12);
    const eqBand = markNamedPart(makeMesh('morningstar_eq_band', eqBandGeo, matBrass));
    eqBand.position.set(0, headCenterY, 0);
    eqBand.rotation.x = Math.PI * 0.5;
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    const merBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHead * 0.99, 0.011 * S, 8, lodSeg(18, 12)), 0.10);
    for (let i = 0; i < 2; i++) {
        const mer = makeMesh(`morningstar_meridian_band_${i}`, merBandGeo, matIron);
        mer.position.set(0, headCenterY, 0);
        mer.rotation.y = i * Math.PI * 0.5;
        animGroup.add(mer);
    }
    merBandGeo.dispose();

    // 6. Faceted forged-steel spikes with hexagonal collar bases
    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();

    const addSpike = (name, dirXYZ, len, rBase) => {
        tmpDir.set(dirXYZ[0], dirXYZ[1], dirXYZ[2]).normalize();
        tmpQuat.setFromUnitVectors(upVec, tmpDir);

        const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBase * 1.24, 0],
            [rBase * 1.16, 0.016 * S],
            [rBase * 0.88, 0.022 * S],
            [0, 0.022 * S]
        ], 6)), 0.12);
        const collar = makeMesh(`${name}_collar`, collarGeo, matBrass);
        const collarDist = L.rHead - 0.012 * S;
        collar.position.set(tmpDir.x * collarDist, headCenterY + tmpDir.y * collarDist, tmpDir.z * collarDist);
        collar.quaternion.copy(tmpQuat);
        animGroup.add(collar);
        collarGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBase, 0],
            [rBase * 0.68, len * 0.38],
            [rBase * 0.26, len * 0.78],
            [0, len]
        ], 4)), 0.18);
        const spike = makeMesh(name, spikeGeo, matSteel);
        const spikeDist = L.rHead - 0.010 * S;
        spike.position.set(tmpDir.x * spikeDist, headCenterY + tmpDir.y * spikeDist, tmpDir.z * spikeDist);
        spike.quaternion.copy(tmpQuat);
        animGroup.add(spike);
        spikeGeo.dispose();
    };

    // Crown top spike (+Y)
    addSpike('morningstar_crown_spike', [0, 1, 0], L.crownSpikeLen, L.rCrownBase);

    // Equatorial spike ring
    const eqCount = spikeDensity === 'brutal' ? 8 : 6;
    for (let i = 0; i < eqCount; i++) {
        const az = (i / eqCount) * Math.PI * 2;
        addSpike(`morningstar_eq_spike_${i}`, [Math.sin(az), 0, Math.cos(az)], L.spikeLen, L.rSpikeBase);
    }

    // Upper hemisphere spike ring (standard & brutal)
    if (spikeDensity === 'standard' || spikeDensity === 'brutal') {
        const upCount = 6;
        const elev = (44 * Math.PI) / 180;
        const cEl = Math.cos(elev);
        const sEl = Math.sin(elev);
        for (let i = 0; i < upCount; i++) {
            const az = ((i + 0.5) / upCount) * Math.PI * 2;
            addSpike(`morningstar_up_spike_${i}`, [Math.sin(az) * cEl, sEl, Math.cos(az) * cEl], L.spikeLen * 0.92, L.rSpikeBase * 0.92);
        }
    }

    // Lower hemisphere spike ring (brutal only, angled clear of cage cup)
    if (spikeDensity === 'brutal') {
        const lowCount = 4;
        const elev = (-36 * Math.PI) / 180;
        const cEl = Math.cos(elev);
        const sEl = Math.sin(elev);
        for (let i = 0; i < lowCount; i++) {
            const az = ((i + 0.5) / lowCount) * Math.PI * 2;
            addSpike(`morningstar_low_spike_${i}`, [Math.sin(az) * cEl, sEl, Math.cos(az) * cEl], L.spikeLen * 0.84, L.rSpikeBase * 0.86);
        }
    }

    // 7. Optional pommel iron ring + skinned lanyard tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('morningstar_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('morningstar_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Hardware sockets & analytical physics collider
    const tipY = headCenterY + L.rHead - 0.010 * S + L.crownSpikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
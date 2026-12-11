// Asset: spiked_palisade_greatshield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi fortified palisade greatshield with forged iron spikes, recessed embrasure, rear straps & ember core.

export const meta = {
    id: 'spiked_palisade_greatshield',
    name: 'Spiked Palisade Greatshield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.74, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_defense', 'bash_spikes', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'greatshield', 'palisade', 'spiked', 'dwarf', 'bastion', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'charred_obsidian', 'gilded_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.18, min: 0.94, max: 1.38, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.82, step: 0.04 },
        spikeTier: { type: 'select', group: 'structure', default: 'siege', options: ['minimal', 'standard', 'siege'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironbound Palisade', values: { woodFinish: 'oak_iron', accentColor: '', shieldHeight: 1.18, shieldWidth: 0.68, spikeTier: 'siege', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pavise', values: { woodFinish: 'oak_iron', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.54, spikeTier: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Citadel Bastion', values: { woodFinish: 'gilded_bastion', accentColor: '', shieldHeight: 1.38, shieldWidth: 0.82, spikeTier: 'siege', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Siege Wall', values: { woodFinish: 'charred_obsidian', accentColor: '#FF6B1A', shieldHeight: 1.22, shieldWidth: 0.70, spikeTier: 'siege', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Bulwark', values: { woodFinish: 'gilded_bastion', accentColor: '#00E5FF', shieldHeight: 1.10, shieldWidth: 0.78, spikeTier: 'standard', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['dwarf_bastion_knight', 'forged_siege_warhammer', 'spiked_barricade_wall', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_iron', 'charred_obsidian', 'gilded_bastion'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.94, 1.38, 1.18);
    const shieldWidth = clamp(options.shieldWidth, 0.54, 0.82, 0.68);
    const spikeTier = pick(options.spikeTier, ['minimal', 'standard', 'siege'], 'siege');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldHeight, shieldWidth, spikeTier, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: spikeTier === 'siege' ? 'legendary' : (spikeTier === 'standard' ? 'epic' : 'rare')
    });

    const PALETTES = {
        oak_iron: {
            woodMain: '#8C5B34', woodDark: '#633D20', iron: '#3A414A',
            steel: '#B2BECB', brass: '#D4A24C', leather: '#523420',
            cloth: '#B8333E', glow: '#FF8C24'
        },
        charred_obsidian: {
            woodMain: '#473B35', woodDark: '#2E2623', iron: '#2A2E36',
            steel: '#8A95A5', brass: '#C47D3B', leather: '#3B2820',
            cloth: '#7A2538', glow: '#FF5A1F'
        },
        gilded_bastion: {
            woodMain: '#9E6D42', woodDark: '#6F4826', iron: '#434A56',
            steel: '#CBD6E2', brass: '#E2B454', leather: '#5E3B24',
            cloth: '#285BB8', glow: '#38D6FF'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isStandardPlus = spikeTier === 'standard' || spikeTier === 'siege';
    const isSiege = spikeTier === 'siege';

    const L = strictLayout({
        S,
        shieldH: shieldHeight * S,
        shieldW: shieldWidth * S,
        plankThick: 0.064 * S,
        slabCenterZ: 0.102 * S,
        slabFrontZ: 0.134 * S,
        slabBackZ: 0.070 * S,
        arcDepth: 0.058 * S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        bandH: 0.078 * S,
        bandThick: 0.026 * S,
        bandTopY: shieldHeight * S * 0.26,
        bandBotY: -shieldHeight * S * 0.30,
        bossY: -0.02 * S,
        rBoss: Math.min(0.132 * S, shieldWidth * S * 0.21),
        rSpikeBase: 0.028 * S,
        spikeLen: (isSiege ? 0.165 : 0.125) * S,
        rRivet: 0.011 * S,
        centerTopY: shieldHeight * S * 0.54
    });

    const matWoodMain = makeMat('mat_shield_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_shield_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_shield_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood_main) matByName.mat_shield_wood_main.color.set(p.woodMain);
        if (matByName.mat_shield_wood_dark) matByName.mat_shield_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.30);
            setNightEmissive(matByName.mat_shield_core, g, 1.55);
        }
    });

    const evalArcZ = (x) => {
        const nx = clamp(x / (L.shieldW * 0.5), -1, 1, 0);
        return L.slabCenterZ - nx * nx * L.arcDepth;
    };
    const evalArcYaw = (x) => {
        const nx = clamp(x / (L.shieldW * 0.5), -1, 1, 0);
        return -nx * 0.16;
    };

    const bodyGroup = markNamedPart(makeGroup('palisade_body'));
    animGroup.add(bodyGroup);

    // Layer 1 & 2: 5 Sculpted Palisade Timber Planks with Chiseled Stake Tips
    const plankCount = 5;
    const plankStep = L.shieldW / plankCount;
    const plankW = plankStep * 0.94;
    const heightFactors = [0.84, 0.93, 1.0, 0.93, 0.84];
    const tipBoosts = isStandardPlus ? [0.11, 0.135, 0.16, 0.135, 0.11] : [0.06, 0.08, 0.105, 0.08, 0.06];
    let centerPlankMesh = null;

    for (let i = 0; i < plankCount; i++) {
        const idxOff = i - 2;
        const px = idxOff * plankStep;
        const pz = evalArcZ(px);
        const pYaw = evalArcYaw(px);
        const hBase = L.shieldH * heightFactors[i];
        const yBot = -hBase * 0.48;
        const yShoulder = hBase * 0.42;
        const yTip = yShoulder + tipBoosts[i] * S;
        const hw = plankW * 0.5;
        const tipBias = idxOff === 0 ? 0 : (idxOff > 0 ? -0.18 * hw : 0.18 * hw);

        const plankPts = [
            [-hw * 0.92, yBot],
            [hw * 0.92, yBot],
            [hw, yBot + 0.06 * S],
            [hw, yShoulder],
            [tipBias, yTip],
            [-hw, yShoulder],
            [-hw, yBot + 0.06 * S]
        ];
        const plankGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(plankPts, L.plankThick, 0.008 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }),
            0.10
        );
        const plankMat = i % 2 === 0 ? matWoodMain : matWoodDark;
        const plankMesh = makeMesh(`palisade_plank_${i + 1}`, plankGeo, plankMat);
        plankMesh.position.set(px, 0, pz);
        plankMesh.rotation.set((rand() - 0.5) * 0.015, pYaw, (rand() - 0.5) * 0.022);
        bodyGroup.add(plankMesh);
        plankGeo.dispose();

        if (i === 2) centerPlankMesh = plankMesh;

        // Forged iron palisade tip cap on top stakes
        if (isStandardPlus || i === 1 || i === 2 || i === 3) {
            const capPts = [
                [-hw * 0.82, yShoulder - 0.025 * S],
                [hw * 0.82, yShoulder - 0.025 * S],
                [tipBias, yTip + 0.024 * S]
            ];
            const capGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(capPts, L.plankThick + 0.014 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }),
                0.16
            );
            const capMesh = makeMesh(`palisade_tip_cap_${i + 1}`, capGeo, matSteel);
            capMesh.position.set(px, 0, pz);
            capMesh.rotation.copy(plankMesh.rotation);
            bodyGroup.add(capMesh);
            capGeo.dispose();
        }
    }

    // Layer 3: Forged Iron Horizontal Binding Bands, Edge Flanges & Viewing Embrasure
    const bandYList = [L.bandTopY, L.bandBotY];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (let bi = 0; bi < bandYList.length; bi++) {
        const by = bandYList[bi];
        const bTag = bi === 0 ? 'top' : 'bot';
        const bandPts = [];
        for (let k = -2; k <= 2; k++) {
            const bx = k * plankStep * 1.02;
            bandPts.push([bx, by, evalArcZ(bx) + L.plankThick * 0.5 + 0.008 * S]);
        }
        const bandGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(bandPts, L.bandH * 0.52, 16, 8, {
                profile: 'strap', aspect: 0.30, normalHint: [0, 0, 1], capEnds: true
            }),
            0.14
        );
        const bandMesh = markNamedPart(makeMesh(`iron_binding_band_${bTag}`, bandGeo, matIron));
        bodyGroup.add(bandMesh);
        bandGeo.dispose();

        // Chunky rivets across each plank on front binding band
        for (let i = 0; i < plankCount; i++) {
            const rx = (i - 2) * plankStep;
            const rz = evalArcZ(rx) + L.plankThick * 0.5 + 0.020 * S;
            const riv = makeMesh(`band_rivet_${bTag}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(rx, by, rz);
            bodyGroup.add(riv);
        }
    }

    // Heavy forged iron left/right vertical edge rim guards
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const edgeX = sx * (L.shieldW * 0.5 + 0.006 * S);
        const edgeZ = evalArcZ(edgeX);
        const edgeH = L.shieldH * 0.72;
        const rimGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.036 * S, edgeH, L.plankThick + 0.022 * S, 0.010 * S, 2, 2.5),
            0.14
        );
        const rimMesh = makeMesh(`iron_edge_rim_${tag}`, rimGeo, matIron);
        rimMesh.position.set(edgeX, -0.02 * S, edgeZ);
        rimMesh.rotation.y = evalArcYaw(edgeX);
        bodyGroup.add(rimMesh);
        rimGeo.dispose();

        // Side serrated spurs in Siege tier
        if (isSiege) {
            const spurGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.068 * S], [0.003 * S, 0.105 * S], [0, 0.112 * S]
            ], 6), 0.18);
            for (const sy of [-0.18 * L.shieldH, 0.16 * L.shieldH]) {
                const spur = makeMesh(`side_spur_${tag}_${sy > 0 ? 'u' : 'd'}`, spurGeo, matSteel);
                spur.position.set(edgeX + sx * 0.008 * S, sy, edgeZ + 0.006 * S);
                spur.rotation.z = -sx * Math.PI * 0.5;
                spur.rotation.y = evalArcYaw(edgeX);
                bodyGroup.add(spur);
            }
            spurGeo.dispose();
        }
    }

    // Recessed viewing embrasure / bastion brow plate on upper third
    const embY = L.bandTopY + 0.095 * S;
    const embD = 0.028 * S;
    const embGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.shieldW * 0.44, 0.072 * S, embD, 0.016 * S, 0.014 * S, 0.005 * S, { face: '+z' }),
        0.14
    );
    const embMesh = markNamedPart(makeMesh('bastion_view_embrasure', embGeo, matIron));
    embMesh.position.set(0, embY, L.slabFrontZ + embD * 0.5 - 0.004 * S);
    bodyGroup.add(embMesh);
    embGeo.dispose();

    // Central Forged Iron Umbo / Boss + Core Pivot Energy Crystal
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss, 0.018 * S],
        [L.rBoss * 0.82, 0.036 * S], [L.rBoss * 0.56, 0.058 * S],
        [L.rBoss * 0.42, 0.064 * S], [0, 0.052 * S]
    ], 8), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_iron_boss', bossGeo, matIron));
    bossMesh.position.set(0, L.bossY, L.slabFrontZ - 0.006 * S);
    bossMesh.rotation.x = Math.PI * 0.5;
    bodyGroup.add(bossMesh);
    bossGeo.dispose();

    const bossRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.72, 0], [L.rBoss * 0.72, 0.016 * S],
        [L.rBoss * 0.56, 0.024 * S], [0, 0.014 * S]
    ], 8), 0.16);
    const bossRing = makeMesh('shield_boss_brass_collar', bossRingGeo, matBrass);
    bossRing.position.set(0, L.bossY, L.slabFrontZ + 0.030 * S);
    bossRing.rotation.x = Math.PI * 0.5;
    bodyGroup.add(bossRing);
    bossRingGeo.dispose();

    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const br = makeMesh(`boss_rivet_${k + 1}`, rivetGeo, matBrass);
        br.position.set(Math.cos(ang) * L.rBoss * 0.86, L.bossY + Math.sin(ang) * L.rBoss * 0.86, L.slabFrontZ + 0.018 * S);
        bodyGroup.add(br);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.slabFrontZ + 0.064 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('shield_ember_core', gemGeo, matCore, false));
    gemGeo.dispose();

    // Layer 4A: Front Ramming Spikes & Bottom Ground-Planting Stakes (driven by spikeTier)
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpikeBase * 1.25, 0], [L.rSpikeBase * 1.25, 0.018 * S],
        [L.rSpikeBase * 0.92, 0.028 * S], [L.rSpikeBase * 0.42, L.spikeLen * 0.68],
        [0.004 * S, L.spikeLen * 0.96], [0, L.spikeLen]
    ], 6), 0.18);

    if (isStandardPlus) {
        const spikeCoords = isSiege
            ? [
                [-plankStep * 1.15, L.bandTopY, 0.95], [plankStep * 1.15, L.bandTopY, 0.95],
                [-plankStep * 1.55, L.bossY, 1.05], [plankStep * 1.55, L.bossY, 1.05],
                [-plankStep * 1.15, L.bandBotY, 0.95], [plankStep * 1.15, L.bandBotY, 0.95]
            ]
            : [
                [-plankStep * 1.25, L.bandTopY, 0.88], [plankStep * 1.25, L.bandTopY, 0.88],
                [-plankStep * 1.25, L.bandBotY, 0.88], [plankStep * 1.25, L.bandBotY, 0.88]
            ];

        for (let si = 0; si < spikeCoords.length; si++) {
            const [sx, sy, sc] = spikeCoords[si];
            const sz = evalArcZ(sx) + L.plankThick * 0.5 + 0.006 * S;
            const sp = makeMesh(`front_ram_spike_${si + 1}`, spikeGeo, matSteel);
            sp.position.set(sx, sy, sz);
            sp.rotation.set(Math.PI * 0.5, evalArcYaw(sx), 0);
            sp.scale.set(sc, sc, sc);
            bodyGroup.add(sp);
        }
    } else {
        // Minimal tier: twin compact reinforcement studs flanking boss
        for (const sx of [-1, 1]) {
            const bx = sx * plankStep * 1.25;
            const sp = makeMesh(`front_mini_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel);
            sp.position.set(bx, L.bossY, evalArcZ(bx) + L.plankThick * 0.5 + 0.006 * S);
            sp.rotation.set(Math.PI * 0.5, evalArcYaw(bx), 0);
            sp.scale.set(0.68, 0.68, 0.68);
            bodyGroup.add(sp);
        }
    }
    spikeGeo.dispose();

    // Bottom ground-planting iron stakes (Siege tier)
    if (isSiege) {
        const groundStakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S],
            [0.015 * S, 0.095 * S], [0.004 * S, 0.145 * S], [0, 0.155 * S]
        ], 6), 0.16);
        for (const idx of [-1, 0, 1]) {
            const gx = idx * plankStep * 1.2;
            const gy = -L.shieldH * (idx === 0 ? 0.47 : 0.44);
            const gz = evalArcZ(gx);
            const gs = makeMesh(`ground_stake_${idx + 2}`, groundStakeGeo, matSteel);
            gs.position.set(gx, gy, gz);
            gs.rotation.x = Math.PI;
            bodyGroup.add(gs);
        }
        groundStakeGeo.dispose();
    }

    // Layer 5A: 512px Heraldic War-Brand Decal on unobstructed central plank
    if (centerPlankMesh) {
        const decalY = (L.bossY + L.rBoss + (L.bandTopY - L.bandH * 0.5)) * 0.5;
        const availH = (L.bandTopY - L.bandH * 0.5) - (L.bossY + L.rBoss);
        const decalSize = Math.min(plankW * 0.84, Math.max(0.068 * S, availH * 0.72));
        const crestMat = makeCanvasDecal('mat_shield_war_crest', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.08);
            ctx2d.lineTo(w * 0.88, h * 0.34);
            ctx2d.lineTo(w * 0.74, h * 0.88);
            ctx2d.lineTo(w * 0.26, h * 0.88);
            ctx2d.lineTo(w * 0.12, h * 0.34);
            ctx2d.closePath();
            ctx2d.fillStyle = pal.iron;
            ctx2d.fill();
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.20);
            ctx2d.lineTo(w * 0.66, h * 0.52);
            ctx2d.lineTo(w * 0.5, h * 0.78);
            ctx2d.lineTo(w * 0.34, h * 0.52);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.26, alphaTest: 0.35 });
        mountSurfaceDecal('shield_heraldic_crest', centerPlankMesh, crestMat, [decalSize, decalSize], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, decalY], parent: bodyGroup
        });
    }

    // Layer 4B: Detailed Rear Ergonomic Rig (-Z Back Face — Zero Flat Slab)
    const rearGroup = markNamedPart(makeGroup('shield_rear_rig'));
    animGroup.add(rearGroup);

    // Sculpted vertical leather grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip'
    });
    rearGroup.add(gripRes.group);

    // Upper & lower forged iron grip mounting brackets bridging [0, ±gripLen/2, 0] into shield back
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const by = sy * (L.gripLen * 0.46);
        makeStrutBetween(
            `grip_bracket_${tag}`,
            [0, by, 0],
            [0, by + sy * 0.025 * S, L.slabBackZ + 0.014 * S],
            [0.016 * S, 0.018 * S],
            matIron,
            { embed: 0.012 * S, radialSeg: 8, parent: rearGroup }
        );
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.4), 0.12);
        const plate = makeMesh(`grip_anchor_plate_${tag}`, plateGeo, matIron);
        plate.position.set(0, by + sy * 0.028 * S, L.slabBackZ - 0.004 * S);
        rearGroup.add(plate);
        plateGeo.dispose();
    }

    // Rear wooden cross-battens + diagonal iron braces
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const by = sy > 0 ? L.bandTopY : L.bandBotY;
        const battenPts = [];
        for (let k = -2; k <= 2; k++) {
            const bx = k * plankStep * 0.92;
            battenPts.push([bx, by, evalArcZ(bx) - L.plankThick * 0.5 - 0.006 * S]);
        }
        const battenGeo = makeTaperedTube(battenPts, 0.030 * S, 12, 8, {
            profile: 'rect', aspect: 0.48, normalHint: [0, 0, 1], capEnds: true
        });
        rearGroup.add(makeMesh(`rear_cross_batten_${tag}`, battenGeo, matWoodDark));
        battenGeo.dispose();
    }

    makeStrutBetween('rear_brace_diag_1', [-L.shieldW * 0.34, L.bandTopY, evalArcZ(-L.shieldW * 0.34) - L.plankThick * 0.5], [L.shieldW * 0.34, L.bandBotY, evalArcZ(L.shieldW * 0.34) - L.plankThick * 0.5], 0.013 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: rearGroup });
    makeStrutBetween('rear_brace_diag_2', [L.shieldW * 0.34, L.bandTopY, evalArcZ(L.shieldW * 0.34) - L.plankThick * 0.5], [-L.shieldW * 0.34, L.bandBotY, evalArcZ(-L.shieldW * 0.34) - L.plankThick * 0.5], 0.013 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: rearGroup });

    // Quilted leather forearm cushion pad + twin arched leather arm straps & brass buckles
    const padX = -0.15 * S;
    const padZ = evalArcZ(padX) - L.plankThick * 0.5 - 0.010 * S;
    const padGeo = makeRoundedBox(0.145 * S, 0.28 * S, 0.032 * S, 0.012 * S, 2, 2.35);
    const padMesh = markNamedPart(makeMesh('rear_forearm_cushion', padGeo, matLeather));
    padMesh.position.set(padX, 0, padZ);
    padMesh.rotation.y = evalArcYaw(padX);
    rearGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.14);
    for (const sy of [-0.085 * S, 0.085 * S]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const strapPts = [
            [padX - 0.068 * S, sy, padZ + 0.010 * S],
            [padX - 0.055 * S, sy, padZ - 0.055 * S],
            [padX, sy, padZ - 0.078 * S],
            [padX + 0.055 * S, sy, padZ - 0.055 * S],
            [padX + 0.068 * S, sy, padZ + 0.010 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.020 * S, 14, 8, {
            profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0], capEnds: true
        });
        rearGroup.add(makeMesh(`forearm_strap_${tag}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`strap_buckle_${tag}`, buckleGeo, matBrass);
        buckle.position.set(padX, sy, padZ - 0.080 * S);
        rearGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Layer 5B: Asymmetric Skinned War-Pennant Tassel on Lower-Left Iron Loop
    if (isStandardPlus) {
        const loopX = plankStep * 1.45;
        const loopY = L.bandBotY - 0.038 * S;
        const loopZ = evalArcZ(loopX) + L.plankThick * 0.5 + 0.016 * S;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const loopRing = makeMesh('banner_iron_ring', ringGeo, matIron);
        loopRing.position.set(loopX, loopY, loopZ);
        bodyGroup.add(loopRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [loopX, loopY - 0.012 * S, loopZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('war_pennant_tassel', [
            [0, 0, 0], [0.010 * S, -0.065 * S, 0.010 * S], [0.016 * S, -0.140 * S, 0.014 * S]
        ], [0.024 * S, 0.030 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.centerTopY + 0.04 * S, L.slabFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
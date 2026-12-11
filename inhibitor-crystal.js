// Asset: inhibitor_crystal | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Style: vinyl_chibi miniature diorama
// Articulated floating faceted crystal, counter-rotating gyro containment rings, and asymmetric rune relay plinth.

export const meta = {
    id: 'inhibitor_crystal',
    name: 'Inhibitor Crystal',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_mechanism', 'floating_core', 'night_glow', 'equippable_sockets'],
    sceneTags: ['inhibitor', 'crystal', 'moba', 'rts', 'monolith', 'arcane', 'objective', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_order', options: ['azure_order', 'crimson_chaos', 'emerald_sanctum', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.30, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Order Inhibitor',
            values: { colorway: 'azure_order', accentColor: '', crystalHeight: 1.85, pylonCount: 4, hasGyroRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Relay Shard',
            values: { colorway: 'emerald_sanctum', accentColor: '', crystalHeight: 1.45, pylonCount: 3, hasGyroRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Nexus Spire',
            values: { colorway: 'void_amethyst', accentColor: '', crystalHeight: 2.30, pylonCount: 6, hasGyroRings: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Overcharged Night Core',
            values: { colorway: 'crimson_chaos', accentColor: '#FF3B6B', crystalHeight: 1.95, pylonCount: 4, hasGyroRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Monolith Altar',
            values: { colorway: 'azure_order', accentColor: '#00E5FF', crystalHeight: 2.15, pylonCount: 5, hasGyroRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nexus_core_spire', 'lane_defense_turret', 'healing_fountain_shrine', 'arcane_ward_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_order', 'crimson_chaos', 'emerald_sanctum', 'void_amethyst'], 'azure_order');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 1.45, 2.30, 1.85);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, pylonCount, hasGyroRings, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_order: {
            stone: '#727C8C', slate: '#4B5361', brass: '#D6A64E', iron: '#3A414D',
            crystal: '#4CC9F0', core: '#00E5FF', motifBg: '#2C3748'
        },
        crimson_chaos: {
            stone: '#6D656C', slate: '#463E44', brass: '#C98A42', iron: '#383238',
            crystal: '#E63956', core: '#FF3B6B', motifBg: '#3D242C'
        },
        emerald_sanctum: {
            stone: '#6D7A74', slate: '#46524D', brass: '#D4B059', iron: '#353E3B',
            crystal: '#34D399', core: '#2CF5A0', motifBg: '#233B32'
        },
        void_amethyst: {
            stone: '#69667A', slate: '#433F54', brass: '#C9A25B', iron: '#343144',
            crystal: '#A855F7', core: '#C870FF', motifBg: '#2E2542'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_order;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        pylonCount,
        hasGyroRings,
        rPlinth: 1.66 * S,
        plinthH: 0.28 * S,
        rUpper: 1.38 * S,
        upperH: 0.22 * S,
        plinthTopY: 0.48 * S,
        rWell: 0.64 * S,
        crystalH: crystalHeight * S,
        rCrystal: 0.36 * S,
        coreY: 0.48 * S + crystalHeight * S * 0.5 + 0.34 * S,
        rRingInner: 0.58 * S,
        rRingOuter: 0.78 * S,
        pylonOrbitR: 1.18 * S,
        pylonH: (1.28 + (crystalHeight - 1.45) * 0.35) * S
    });

    const matStone = makeMat('mat_inhibitor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matSlate = makeMat('mat_inhibitor_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_inhibitor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_inhibitor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_inhibitor_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.74, side: THREE.FrontSide, depthWrite: false,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.45 : 0.16,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.45
    });
    const matCore = makeMat('mat_inhibitor_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.60,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.60,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.45, 1.65] });

    const wellRuneMat = makeCanvasDecal('mat_inhibitor_well_rune', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = pal.motifBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.28, cy + Math.sin(ang) * r * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = coreHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_inhibitor_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.brass, accentColor: coreHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_order;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_inhibitor_stone) matByName.mat_inhibitor_stone.color.set(p.stone);
        if (matByName.mat_inhibitor_slate) matByName.mat_inhibitor_slate.color.set(p.slate);
        if (matByName.mat_inhibitor_brass) matByName.mat_inhibitor_brass.color.set(p.brass);
        if (matByName.mat_inhibitor_iron) matByName.mat_inhibitor_iron.color.set(p.iron);
        if (matByName.mat_inhibitor_crystal) {
            matByName.mat_inhibitor_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_inhibitor_crystal, p.crystal, 0.16);
            setNightEmissive(matByName.mat_inhibitor_crystal, p.crystal, 0.45);
        }
        if (matByName.mat_inhibitor_core) {
            matByName.mat_inhibitor_core.color.set(g);
            setDayEmissive(matByName.mat_inhibitor_core, g, 0.60);
            setNightEmissive(matByName.mat_inhibitor_core, g, 1.65);
        }
        if (matByName.mat_inhibitor_well_rune) {
            setDayEmissive(matByName.mat_inhibitor_well_rune, g, 0.28);
            setNightEmissive(matByName.mat_inhibitor_well_rune, g, 0.95);
        }
    });

    // ---- 1. Stepped Octagonal Stone Plinth & Arcane Well ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.12, 0.35);
    const plinthBase = markNamedPart(makeMesh('inhibitor_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBase);

    const upperBaseY = L.plinthH - 0.02 * S;
    const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rUpper, 0],
        [L.rUpper, L.upperH * 0.72],
        [L.rUpper - 0.07 * S, L.upperH],
        [0, L.upperH]
    ], 8)), 0.12, 0.35);
    const plinthUpper = markNamedPart(makeMesh('inhibitor_plinth_upper', plinthUpperGeo, matSlate));
    plinthUpper.position.set(0, upperBaseY, 0);
    animGroup.add(plinthUpper);

    const brassTrimGeo = makeLatheProfile([
        [0, 0],
        [L.rUpper + 0.03 * S, 0],
        [L.rUpper + 0.04 * S, 0.035 * S],
        [L.rUpper + 0.01 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 8);
    const brassTrim = makeMesh('inhibitor_plinth_brass_trim', brassTrimGeo, matBrass);
    brassTrim.position.set(0, upperBaseY + 0.015 * S, 0);
    animGroup.add(brassTrim);

    const wellRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rWell + 0.12 * S, 0],
        [L.rWell + 0.10 * S, 0.075 * S],
        [L.rWell + 0.02 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 16), 0.14, 0.35);
    const wellRim = markNamedPart(makeMesh('inhibitor_well_rim', wellRimGeo, matBrass));
    wellRim.position.set(0, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(wellRim);

    const wellDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rWell * 0.94, 0],
        [L.rWell * 0.94, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    const wellDisc = makeMesh('inhibitor_well_disc', wellDiscGeo, matSlate);
    wellDisc.position.set(0, L.plinthTopY + 0.045 * S, 0);
    animGroup.add(wellDisc);

    mountSurfaceDecal('inhibitor_well_mandala', wellDisc, wellRuneMat, [L.rWell * 1.66, L.rWell * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Containment Buttress Pylons (Strict Plinth Footprint & Sweep Clearance) ----
    const pylonFootGeo = makeRoundedBox(0.36 * S, 0.24 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.88);
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pylonH, 0.30 * S, 0.035 * S, 2, 2.45, 0.72), 0.14, 0.35);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.5), 0.16, 0.35);
    const pylonRuneGeo = makeRoundedBox(0.08 * S, L.pylonH * 0.56, 0.045 * S, 0.012 * S, 1, 2.5);
    const pylonFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.085 * S, 0.06 * S], [0.06 * S, 0.16 * S], [0, 0.26 * S]
    ], 6)), 0.18, 0.35);

    const pylonStartAngle = Math.PI * 0.25;
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = pylonStartAngle + (i / L.pylonCount) * Math.PI * 2;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const px = cosA * L.pylonOrbitR;
        const pz = sinA * L.pylonOrbitR;
        const yawToCenter = Math.atan2(-px, -pz);

        const pFoot = makeMesh(`inhibitor_pylon_foot_${i + 1}`, pylonFootGeo, matStone);
        pFoot.position.set(px, L.plinthTopY + 0.08 * S, pz);
        pFoot.rotation.y = yawToCenter;
        animGroup.add(pFoot);

        const tiltIn = 0.14;
        const midR = L.pylonOrbitR - Math.sin(tiltIn) * (L.pylonH * 0.45);
        const shaftMidY = L.plinthTopY + 0.14 * S + Math.cos(tiltIn) * (L.pylonH * 0.5);
        const pShaft = markNamedPart(makeMesh(`inhibitor_pylon_${i + 1}`, pylonShaftGeo, matStone));
        pShaft.position.set(cosA * midR, shaftMidY, sinA * midR);
        pShaft.rotation.set(0, yawToCenter, 0);
        pShaft.rotateX(tiltIn);
        animGroup.add(pShaft);

        const topR = L.pylonOrbitR - Math.sin(tiltIn) * (L.pylonH * 0.96);
        const topY = L.plinthTopY + 0.14 * S + Math.cos(tiltIn) * L.pylonH;
        const pCap = makeMesh(`inhibitor_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
        pCap.position.set(cosA * topR, topY, sinA * topR);
        pCap.rotation.set(0, yawToCenter, 0);
        pCap.rotateX(tiltIn);
        animGroup.add(pCap);

        const pFinial = makeMesh(`inhibitor_pylon_finial_${i + 1}`, pylonFinialGeo, matIron);
        pFinial.position.set(cosA * topR, topY + 0.04 * S, sinA * topR);
        pFinial.rotation.set(0, yawToCenter, 0);
        pFinial.rotateX(tiltIn);
        animGroup.add(pFinial);

        const runeR = midR - 0.13 * S;
        const pRune = makeMesh(`inhibitor_pylon_rune_${i + 1}`, pylonRuneGeo, matCore, false);
        pRune.position.set(cosA * runeR, shaftMidY + 0.04 * S, sinA * runeR);
        pRune.rotation.set(0, yawToCenter, 0);
        pRune.rotateX(tiltIn);
        animGroup.add(pRune);

        const braceOuterR = L.rPlinth - 0.18 * S;
        makeStrutBetween(
            `inhibitor_pylon_brace_${i + 1}`,
            [cosA * braceOuterR, L.plinthH - 0.04 * S, sinA * braceOuterR],
            [cosA * (midR + 0.06 * S), shaftMidY - 0.10 * S, sinA * (midR + 0.06 * S)],
            [0.042 * S, 0.032 * S],
            matBrass,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    pylonFootGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCapGeo.dispose();
    pylonRuneGeo.dispose();
    pylonFinialGeo.dispose();

    // ---- 3. Hero Asymmetric Focal Accents (Front-Right Conduit Relay & Rear-Left Crystal Outcrop) ----
    const relayX = 0.0, relayZ = L.rUpper - 0.30 * S;
    const relayHousing = markNamedPart(makeMesh('inhibitor_conduit_relay', makeRoundedBox(0.54 * S, 0.44 * S, 0.34 * S, 0.04 * S, 2, 2.45, 0.92), matIron));
    relayHousing.position.set(relayX, L.plinthTopY + 0.20 * S, relayZ);
    animGroup.add(relayHousing);

    const relayCap = makeMesh('inhibitor_relay_cap', makeRoundedBox(0.58 * S, 0.08 * S, 0.38 * S, 0.025 * S, 2, 2.5), matBrass);
    relayCap.position.set(relayX, L.plinthTopY + 0.43 * S, relayZ);
    animGroup.add(relayCap);

    const relayPanel = makeMesh('inhibitor_relay_badge', makeRecessedPanel(0.36 * S, 0.28 * S, 0.08 * S, 0.04 * S, 0.045 * S, 0.012 * S), matBrass);
    relayPanel.position.set(relayX, L.plinthTopY + 0.21 * S, relayZ + 0.16 * S);
    animGroup.add(relayPanel);

    mountSurfaceDecal('inhibitor_faction_crest', relayPanel, crestMat, [0.26 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitCableGeo = makeTaperedTube([
        [relayX, L.plinthTopY + 0.14 * S, relayZ - 0.12 * S],
        [relayX + 0.08 * S, L.plinthTopY + 0.06 * S, relayZ - 0.26 * S],
        [relayX + 0.04 * S, L.plinthTopY + 0.03 * S, L.rWell + 0.04 * S]
    ], [0.036 * S, 0.032 * S, 0.030 * S], 10, 8);
    const conduitCable = makeMesh('inhibitor_conduit_cable', conduitCableGeo, matBrass);
    animGroup.add(conduitCable);

    const outcropShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.04 * S], [0.095 * S, 0.26 * S], [0, 0.42 * S]
    ], 5)), 0.18, 0.35);
    const outcropCoords = [
        [-0.56 * S, -0.82 * S, 0.26, -0.18, 1.05],
        [-0.72 * S, -0.68 * S, -0.14, 0.32, 0.78],
        [-0.42 * S, -0.92 * S, 0.12, 0.24, 0.68]
    ];
    for (let k = 0; k < outcropCoords.length; k++) {
        const [ox, oz, rx, rz, sc] = outcropCoords[k];
        const shard = makeMesh(`inhibitor_outcrop_shard_${k + 1}`, outcropShardGeo, matCrystal);
        shard.position.set(ox, L.plinthTopY - 0.04 * S, oz);
        shard.rotation.set(rx + (rand() - 0.5) * 0.06, k * 1.1, rz + (rand() - 0.5) * 0.06);
        shard.scale.set(sc, sc, sc);
        animGroup.add(shard);
    }
    outcropShardGeo.dispose();

    // ---- 4. Floating & Spinning Hero Crystal Hierarchy (rotary_mechanism) ----
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06, bobHz: 0.65 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));

    const halfH = L.crystalH * 0.5;
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH],
        [L.rCrystal * 0.76, -halfH * 0.38],
        [L.rCrystal, 0],
        [L.rCrystal * 0.84, halfH * 0.42],
        [0, halfH]
    ], 6)), 0.24, 0.35);
    const heroCrystal = markNamedPart(makeMesh('inhibitor_hero_crystal', outerCrystalGeo, matCrystal));
    heroCrystal.userData.allowFloat = true;
    corePivot.add(heroCrystal);

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH * 0.68],
        [L.rCrystal * 0.52, -halfH * 0.18],
        [L.rCrystal * 0.56, halfH * 0.14],
        [0, halfH * 0.68]
    ], 6)), 0.18, 0.35);
    const innerCore = markNamedPart(makeMesh('inhibitor_inner_core', innerCoreGeo, matCore, false));
    innerCore.userData.allowFloat = true;
    corePivot.add(innerCore);

    const claspRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCrystal * 0.94, -0.055 * S],
        [L.rCrystal * 1.12, -0.035 * S],
        [L.rCrystal * 1.12, 0.035 * S],
        [L.rCrystal * 0.94, 0.055 * S],
        [L.rCrystal * 0.94, -0.055 * S]
    ], 6)), 0.16, 0.35);
    const crystalClasp = makeMesh('inhibitor_crystal_clasp', claspRingGeo, matBrass);
    crystalClasp.userData.allowFloat = true;
    corePivot.add(crystalClasp);

    const miniShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [0.068 * S, -0.02 * S],
        [0.058 * S, 0.05 * S],
        [0, 0.18 * S]
    ], 5)), 0.20, 0.35);
    for (let s = 0; s < 3; s++) {
        const sAng = (s / 3) * Math.PI * 2 + 0.4;
        const sDist = L.rCrystal + 0.16 * S;
        const sY = (s - 1) * 0.18 * S;
        const orbShard = makeMesh(`inhibitor_orbit_shard_${s + 1}`, miniShardGeo, matCore, false);
        orbShard.position.set(Math.cos(sAng) * sDist, sY, Math.sin(sAng) * sDist);
        orbShard.rotation.set(0.18, -sAng, 0.12);
        orbShard.userData.allowFloat = true;
        corePivot.add(orbShard);
    }
    miniShardGeo.dispose();

    // ---- 5. Counter-Rotating Gyro Containment Rings (Structure Knob Toggle) ----
    if (L.hasGyroRings) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -22, spinAxis: 'y' }
        }));
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', [0.30, 0, 0.16]);

        const innerPts = [];
        for (let p = 0; p < 24; p++) {
            const a = (p / 24) * Math.PI * 2;
            innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const innerRingMesh = markNamedPart(makeMesh(
            'inhibitor_ring_inner',
            makeTaperedTube(innerPts, 0.032 * S, 24, 6, { closed: true, profile: 'rect', aspect: 0.48 }),
            matBrass
        ));
        innerRingMesh.userData.allowFloat = true;
        ringInnerOffset.add(innerRingMesh);

        const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.065 * S], [0.052 * S, 0], [0, 0.065 * S]
        ], 4)), 0.20, 0.35);
        for (let n = 0; n < 4; n++) {
            const na = (n / 4) * Math.PI * 2;
            const nodeMesh = makeMesh(`inhibitor_inner_node_${n + 1}`, nodeGemGeo, matCore, false);
            nodeMesh.position.set(Math.cos(na) * L.rRingInner, 0, Math.sin(na) * L.rRingInner);
            nodeMesh.userData.allowFloat = true;
            ringInnerOffset.add(nodeMesh);
        }

        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y' }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', [-0.22, 0, -0.14]);

        const outerPts = [];
        for (let p = 0; p < 28; p++) {
            const a = (p / 28) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingMesh = markNamedPart(makeMesh(
            'inhibitor_ring_outer',
            makeTaperedTube(outerPts, 0.038 * S, 28, 6, { closed: true, profile: 'rect', aspect: 0.44 }),
            matIron
        ));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);

        const outerBracketGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.018 * S, 1, 2.5);
        for (let n = 0; n < 4; n++) {
            const na = (n / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bracket = makeMesh(`inhibitor_outer_bracket_${n + 1}`, outerBracketGeo, matBrass);
            bracket.position.set(Math.cos(na) * L.rRingOuter, 0, Math.sin(na) * L.rRingOuter);
            bracket.rotation.y = -na;
            bracket.userData.allowFloat = true;
            ringOuterOffset.add(bracket);
        }
        nodeGemGeo.dispose();
        outerBracketGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.coreY + halfH + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthUpper, relayHousing], {
        name: 'col_inhibitor_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(corePivot, {
        name: 'col_inhibitor_crystal', type: 'capsule', axis: 'y', parentNode: corePivot, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
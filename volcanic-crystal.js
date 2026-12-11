// Asset: volcanic_crystal | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted basalt plinth & obsidian crater mound crowned with faceted volcanic crystal spires,
// pulsing magma fissure veins, asymmetric rune monolith & survey piton hardware.

export const meta = {
    id: 'volcanic_crystal',
    name: 'Volcanic Crystal Cluster',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'emissive_core', 'equippable_sockets'],
    sceneTags: ['volcanic', 'crystal', 'lava', 'obsidian', 'basalt', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_obsidian', options: ['magma_obsidian', 'sulfur_amber', 'abyssal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.15, max: 2.25, step: 0.05 },
        crystalCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasMagmaVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Cluster', values: { colorway: 'magma_obsidian', accentColor: '', spireHeight: 1.65, crystalCount: 7, hasMagmaVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shard Outcrop', values: { colorway: 'magma_obsidian', accentColor: '', spireHeight: 1.2, crystalCount: 5, hasMagmaVents: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Caldera Spire', values: { colorway: 'sulfur_amber', accentColor: '', spireHeight: 2.2, crystalCount: 9, hasMagmaVents: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Erupting Night Core', values: { colorway: 'abyssal_amethyst', accentColor: '#FF4E1A', spireHeight: 1.75, crystalCount: 8, hasMagmaVents: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dormant Sulfur Reef', values: { colorway: 'sulfur_amber', accentColor: '#FFB300', spireHeight: 1.45, crystalCount: 6, hasMagmaVents: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['obsidian_lava_arch', 'magma_fumarole_vent', 'volcanic_basalt_bridge', 'ember_forged_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeImplicitBlob, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_obsidian', 'sulfur_amber', 'abyssal_amethyst'], 'magma_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.15, 2.25, 1.65);
    const crystalCount = clampInt(options.crystalCount, 5, 9, 7);
    const hasMagmaVents = options.hasMagmaVents !== undefined ? Boolean(options.hasMagmaVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, crystalCount, hasMagmaVents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        magma_obsidian: { basalt: '#353A44', obsidian: '#22262E', crystal: '#E83A28', crystalTip: '#FF8A2B', magma: '#FF5E1A' },
        sulfur_amber: { basalt: '#3C3934', obsidian: '#282522', crystal: '#E69B1E', crystalTip: '#FFE055', magma: '#FF8C1A' },
        abyssal_amethyst: { basalt: '#2E2B3A', obsidian: '#1E1B28', crystal: '#8E38E8', crystalTip: '#E066FF', magma: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_obsidian;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        rPlinth: 1.18 * S,
        plinthH: 0.22 * S,
        rMound: 0.88 * S,
        moundH: 0.46 * S,
        heroH: spireHeight * S,
        rHero: 0.28 * S,
        heroBaseY: 0.28 * S,
        heroTopY: (0.28 + spireHeight) * S,
        crystalCount
    });

    const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matObsidian = makeMat('mat_obsidian_crust', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.64, metalness: 0.08,
        microKind: 'stone', aoMode: 'warm'
    });
    const matCrystal = makeMat('mat_crystal_primary', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.10,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.42
    });
    const matCrystalTip = makeMat('mat_crystal_tip', 'primary_surface', {
        color: pal.crystalTip, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.72, clearcoatRoughness: 0.08,
        emissive: pal.crystalTip, emissiveIntensity: nightMode ? 0.68 : 0.18,
        dayEmissive: pal.crystalTip, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.crystalTip, nightEmissiveIntensity: 0.68
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: magmaHex, roughness: 0.18, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.30] });

    const matIron = makeMat('mat_survey_iron', 'metal_hardware', {
        color: '#3B424C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_survey_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });

    const runeDecalMat = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C1F26';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(42, 42, w - 84, h - 84);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 96);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 96);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 152);
        ctx2d.lineTo(w * 0.5, h - 152);
        ctx2d.moveTo(w * 0.36, h * 0.44);
        ctx2d.lineTo(w * 0.64, h * 0.44);
        ctx2d.moveTo(w * 0.38, h * 0.58);
        ctx2d.lineTo(w * 0.62, h * 0.58);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.crystalTip;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.14,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.28,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_obsidian;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
        if (matByName.mat_obsidian_crust) matByName.mat_obsidian_crust.color.set(p.obsidian);
        if (matByName.mat_crystal_primary) {
            matByName.mat_crystal_primary.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_primary, p.crystal, 0.12);
            setNightEmissive(matByName.mat_crystal_primary, p.crystal, 0.42);
        }
        if (matByName.mat_crystal_tip) {
            matByName.mat_crystal_tip.color.set(p.crystalTip);
            setDayEmissive(matByName.mat_crystal_tip, p.crystalTip, 0.18);
            setNightEmissive(matByName.mat_crystal_tip, p.crystalTip, 0.68);
        }
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core, mHex, 0.45);
            setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
        }
        if (matByName.mat_volcanic_rune_decal) {
            setDayEmissive(matByName.mat_volcanic_rune_decal, mHex, 0.28);
            setNightEmissive(matByName.mat_volcanic_rune_decal, mHex, 1.35);
        }
    });

    const hexPts = (r, jitter = 0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rr = r * (1 + (jitter ? (rand() - 0.5) * jitter : 0));
            pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rPlinth, 0.08), L.plinthH, 0.03 * S, {
        axis: 'y', cornerRadius: 0.09 * S, bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('basalt_plinth_base', plinthGeo, matBasalt));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const upperPlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rPlinth * 0.80, 0.06), 0.14 * S, 0.025 * S, {
        axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2
    }));
    const upperPlinth = makeMesh('basalt_plinth_tier', upperPlinthGeo, matObsidian);
    upperPlinth.position.set(0, L.plinthH + 0.05 * S, 0);
    upperPlinth.rotation.y = 0.26;
    animGroup.add(upperPlinth);

    const moundRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.26 * S, 0], rx: L.rMound * 0.88, ry: L.moundH * 0.78, rz: L.rMound * 0.84 },
        { op: 'add', pos: [0.34 * S, 0.20 * S, 0.22 * S], rx: 0.38 * S, ry: 0.26 * S, rz: 0.36 * S },
        { op: 'add', pos: [-0.36 * S, 0.22 * S, -0.18 * S], rx: 0.40 * S, ry: 0.28 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.20 * S, 0.18 * S, 0.34 * S], rx: 0.34 * S, ry: 0.24 * S, rz: 0.32 * S },
        { op: 'add', pos: [0.22 * S, 0.20 * S, -0.34 * S], rx: 0.36 * S, ry: 0.25 * S, rz: 0.34 * S },
        { op: 'sub', pos: [0, L.moundH * 0.92, 0], r: 0.30 * S, k: 0.10 }
    ], { resolution: 18, blend: 0.13 * S, noiseAmp: 0.022 * S, noiseFreq: 3.1, seed: 42 });
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(moundRaw), 0.12, 0.32);
    const moundMesh = markNamedPart(makeMesh('obsidian_crater_mound', moundGeo, matBasalt));
    moundMesh.position.set(0, L.plinthH * 0.55, 0);
    animGroup.add(moundMesh);

    const magmaPoolGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.08, seed: 11 });
    const magmaPool = markNamedPart(makeMesh('magma_crater_core', magmaPoolGeo, matMagma, false));
    magmaPool.position.set(0, L.plinthH + 0.22 * S, 0);
    animGroup.add(magmaPool);

    const colSpecs = [
        [0.64, 0.36, 0.42, 0.21],
        [-0.68, 0.30, 0.54, 0.22],
        [0.14, -0.74, 0.62, 0.24],
        [-0.56, -0.52, 0.48, 0.20],
        [0.72, -0.32, 0.38, 0.19],
        [-0.18, 0.72, 0.34, 0.18]
    ];
    for (const [ci, [cx, cz, ch, rCol]] of colSpecs.entries()) {
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(rCol * S, 0.04), ch * S, 0.02 * S, {
            axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
        }));
        const col = makeMesh(`basalt_column_${ci + 1}`, colGeo, ci % 2 === 0 ? matObsidian : matBasalt);
        col.position.set(cx * S, L.plinthH * 0.6 + ch * S * 0.5, cz * S);
        col.rotation.set((rand() - 0.5) * 0.07, ci * 0.52, (rand() - 0.5) * 0.07);
        animGroup.add(col);
    }

    const makeCrystalSpireGeo = (h, rBase) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.92, 0.05 * h],
            [rBase * 1.06, 0.26 * h],
            [rBase * 0.88, 0.74 * h],
            [rBase * 0.56, 0.84 * h],
            [0, h]
        ], 6, [1.0, 1.0, 0.90], 24);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.16, 0.26);
    };

    const crystalMeshes = [];
    const heroSpireGeo = makeCrystalSpireGeo(L.heroH, L.rHero);
    const heroSpire = markNamedPart(makeMesh('crystal_hero_spire', heroSpireGeo, matCrystal));
    heroSpire.position.set(-0.04 * S, L.heroBaseY, -0.03 * S);
    heroSpire.rotation.set(0.08, 0.32, -0.10);
    animGroup.add(heroSpire);
    crystalMeshes.push(heroSpire);

    const heroCrownGeo = makeCrystalSpireGeo(L.heroH * 0.36, L.rHero * 0.58);
    const heroCrown = makeMesh('crystal_hero_crown_bud', heroCrownGeo, matCrystalTip);
    heroCrown.position.set(0.14 * S, L.heroBaseY + 0.16 * S, 0.12 * S);
    heroCrown.rotation.set(0.28, 1.12, -0.24);
    animGroup.add(heroCrown);
    crystalMeshes.push(heroCrown);

    const secCount = L.crystalCount - 1;
    for (let i = 0; i < secCount; i++) {
        const ang = (i / secCount) * Math.PI * 2 + 0.38;
        const rDist = (0.34 + (i % 2) * 0.13) * S;
        const hFrac = 0.42 + ((i * 37) % 100) / 260;
        const hSpire = L.heroH * hFrac;
        const rSpire = L.rHero * (0.46 + (i % 3) * 0.12);
        const tilt = 0.24 + (i % 3) * 0.13;
        const spireGeo = makeCrystalSpireGeo(hSpire, rSpire);
        const spire = makeMesh(`crystal_spire_${i + 1}`, spireGeo, i % 3 === 0 ? matCrystalTip : matCrystal);
        spire.position.set(Math.cos(ang) * rDist, L.heroBaseY - 0.04 * S, Math.sin(ang) * rDist);
        spire.rotation.set(Math.sin(ang) * tilt, ang + 0.45, -Math.cos(ang) * tilt);
        animGroup.add(spire);
        crystalMeshes.push(spire);
    }

    for (let v = 0; v < 4; v++) {
        const va = (v / 4) * Math.PI * 2 + 0.65;
        const veinPts = [
            [Math.cos(va) * 0.16 * S, L.plinthH + 0.26 * S, Math.sin(va) * 0.16 * S],
            [Math.cos(va + 0.12) * 0.46 * S, L.plinthH + 0.22 * S, Math.sin(va + 0.12) * 0.46 * S],
            [Math.cos(va - 0.08) * 0.74 * S, L.plinthH + 0.09 * S, Math.sin(va - 0.08) * 0.74 * S]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.048 * S, 0.036 * S, 0.022 * S], 10, 6, { profile: 'ribbon', aspect: 0.55 });
        const vein = makeMesh(`magma_fissure_vein_${v + 1}`, veinGeo, matMagma, false);
        animGroup.add(vein);
    }

    const runeMonolith = markNamedPart(makeMesh(
        'volcanic_rune_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.58 * S, 0.16 * S, 0.028 * S, 2, 2.4, 0.88)),
        matObsidian
    ));
    runeMonolith.position.set(0.50 * S, L.plinthH + 0.26 * S, 0.62 * S);
    animGroup.add(runeMonolith);
    mountSurfaceDecal('volcanic_rune_sigil', runeMonolith, runeDecalMat, [0.24 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const pitonPos = [-0.66 * S, L.plinthH + 0.56 * S, -0.34 * S];
    const pitonCap = markNamedPart(makeMesh('survey_piton_head', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.025 * S, 2, 2.5), matIron));
    pitonCap.position.set(pitonPos[0], pitonPos[1], pitonPos[2]);
    animGroup.add(pitonCap);

    const pitonRingGeo = makeLatheProfile([
        [0.055 * S, -0.02 * S], [0.095 * S, -0.02 * S], [0.095 * S, 0.02 * S], [0.055 * S, 0.02 * S], [0.055 * S, -0.02 * S]
    ], 12);
    const pitonRing = makeMesh('survey_brass_ring', pitonRingGeo, matBrass);
    pitonRing.position.set(pitonPos[0], pitonPos[1] + 0.05 * S, pitonPos[2]);
    animGroup.add(pitonRing);

    makeStrutBetween('survey_piton_spike', [pitonPos[0], pitonPos[1], pitonPos[2]], [pitonPos[0], L.plinthH + 0.22 * S, pitonPos[2]], 0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('survey_anchor_strut', [pitonPos[0], pitonPos[1] - 0.02 * S, pitonPos[2]], [-0.32 * S, L.plinthH + 0.36 * S, -0.22 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

    if (hasMagmaVents) {
        const ventAngles = [2.25, 4.15, 5.75];
        const ventGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.18 * S, 0.02 * S], [0.15 * S, 0.18 * S], [0.10 * S, 0.30 * S], [0.06 * S, 0.30 * S], [0.05 * S, 0.22 * S], [0, 0.20 * S]
        ], 7)), 0.10, 0.30);
        const ventCoreGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.55 });
        for (const [vi, va] of ventAngles.entries()) {
            const rVent = 0.78 * S;
            const vx = Math.cos(va) * rVent;
            const vz = Math.sin(va) * rVent;
            const vent = makeMesh(`magma_fumarole_vent_${vi + 1}`, ventGeo, matBasalt);
            vent.position.set(vx, L.plinthH * 0.75, vz);
            vent.rotation.y = va;
            const vCore = makeMesh(`magma_vent_glow_${vi + 1}`, ventCoreGeo, matMagma, false);
            vCore.position.set(vx, L.plinthH * 0.75 + 0.25 * S, vz);
            animGroup.add(vent, vCore);
        }
        ventGeo.dispose();
        ventCoreGeo.dispose();

        const budGeo = makeCrystalSpireGeo(0.32 * S, 0.085 * S);
        for (let b = 0; b < 4; b++) {
            const ba = b * 1.55 + 0.92;
            const bud = makeMesh(`crystal_mini_bud_${b + 1}`, budGeo, matCrystalTip);
            bud.position.set(Math.cos(ba) * 0.84 * S, L.plinthH * 0.82, Math.sin(ba) * 0.84 * S);
            bud.rotation.set(Math.sin(ba) * 0.42, ba, -Math.cos(ba) * 0.42);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.05, seed: 7 })), 0.10, 0.30);
    for (const [ri, [rx, rz]] of [[0.86, 0.14], [-0.88, -0.06], [0.22, 0.88], [-0.36, -0.84]].entries()) {
        const rock = makeMesh(`volcanic_rubble_${ri + 1}`, rubbleGeo, ri % 2 === 0 ? matObsidian : matBasalt);
        rock.position.set(rx * S, L.plinthH * 0.82, rz * S);
        rock.rotation.set(0.08, ri * 1.3, -0.06);
        animGroup.add(rock);
    }
    rubbleGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [-0.04 * S, L.heroTopY, -0.03 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.plinthH + 0.30 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthMesh, moundMesh], { name: 'col_volcanic_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crystalMeshes, { name: 'col_volcanic_crystals', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: volcanic_tower | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Tapered obsidian & basalt fortress tower with recessed lava portal, smelter chimney, hanging lantern, and rotating magma core.
// Rig: static_diorama + core_pivot energy core | 5 presets across 1-3 tiers & dual crowns.

export const meta = {
    id: 'volcanic_tower',
    name: 'Volcanic Magma Tower',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'energy_core'],
    sceneTags: ['tower', 'volcanic', 'lava', 'magma', 'fortress', 'obsidian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_ember', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        crownStyle: { type: 'select', group: 'structure', default: 'caldera_brazier', options: ['caldera_brazier', 'obsidian_spire'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Caldera Tower', values: { colorway: 'obsidian_magma', accentColor: '', tiers: 2, footprintWidth: 4.0, crownStyle: 'caldera_brazier', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Outpost', values: { colorway: 'basalt_ember', accentColor: '', tiers: 1, footprintWidth: 3.4, crownStyle: 'caldera_brazier', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Citadel', values: { colorway: 'obsidian_magma', accentColor: '', tiers: 3, footprintWidth: 4.6, crownStyle: 'obsidian_spire', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Erupting Night Spire', values: { colorway: 'basalt_ember', accentColor: '#FF5A1F', tiers: 2, footprintWidth: 4.0, crownStyle: 'obsidian_spire', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sulfur Forge Keep', values: { colorway: 'sulfur_ash', accentColor: '#FFB82E', tiers: 3, footprintWidth: 4.3, crownStyle: 'caldera_brazier', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_lava_bridge', 'obsidian_gate_arch', 'magma_crystal_cluster', 'basalt_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'sulfur_ash'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 1, 3, 2);
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const crownStyle = pick(options.crownStyle, ['caldera_brazier', 'obsidian_spire'], 'caldera_brazier');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, footprintWidth, crownStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#43464E', obsidian: '#262933', trim: '#5B565C', iron: '#3A3E48', brass: '#D49A42', magma: '#FF5E1A' },
        basalt_ember: { basalt: '#4E4746', obsidian: '#2F2829', trim: '#6C5E58', iron: '#3B373B', brass: '#C9893C', magma: '#FF3D2E' },
        sulfur_ash: { basalt: '#54554C', obsidian: '#31342E', trim: '#74725E', iron: '#3E423E', brass: '#D8B04A', magma: '#FFA81E' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const tier1H = 2.85 * S;
    const tier2H = tiers >= 2 ? 2.15 * S : 0;
    const tier3H = tiers >= 3 ? 1.75 * S : 0;
    const plinthH = 0.34 * S;
    const collarH = 0.18 * S;
    const baseWallY = plinthH + collarH - 0.02 * S;
    const topDeckY = baseWallY + tier1H + tier2H + tier3H;

    const L = strictLayout({
        S, tiers,
        plinthW: (footprintWidth + 1.15) * S,
        plinthD: (footprintWidth + 1.15) * S,
        plinthH,
        collarW: (footprintWidth + 0.56) * S,
        collarD: (footprintWidth + 0.56) * S,
        collarH,
        baseWallY,
        t1W: footprintWidth * 0.78 * S,
        t1D: footprintWidth * 0.78 * S,
        t1H: tier1H,
        t1Taper: 0.90,
        t2W: footprintWidth * 0.64 * S,
        t2D: footprintWidth * 0.64 * S,
        t2H: tier2H,
        t2Taper: 0.91,
        t3W: footprintWidth * 0.52 * S,
        t3D: footprintWidth * 0.52 * S,
        t3H: tier3H,
        t3Taper: 0.92,
        topDeckY,
        rCore: 0.34 * S,
        rBrazier: 0.22 * S,
        rDial: 0.24 * S
    });

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.42, metalness: 0.10, microKind: 'stone', surfaceFinish: 'satin'
    });
    const matTrim = makeMat('mat_volc_ash_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_volc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_volc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_volc_glass', 'glass_clear', {
        color: '#FFD4A6', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.48,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.86, 1.14] });

    const crestDecalMat = makeCanvasDecal('mat_volc_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#262933';
        ctx2d.beginPath();
        ctx2d.roundRect(18, 18, w - 36, h - 36, 42);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.fillStyle = magmaHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.68);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.26, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF0C2';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.moveTo(w * 0.36, h * 0.54);
        ctx2d.lineTo(w * 0.64, h * 0.54);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.18,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('mat_volc_pressure_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#242730';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i >= 8 ? magmaHex : '#D8D4C8';
            ctx2d.lineWidth = i % 3 === 0 ? 10 : 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_ash_trim) matByName.mat_volc_ash_trim.color.set(p.trim);
        if (matByName.mat_volc_iron) matByName.mat_volc_iron.color.set(p.iron);
        if (matByName.mat_volc_brass) matByName.mat_volc_brass.color.set(p.brass);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(g);
            setDayEmissive(matByName.mat_volc_magma, g, 0.48);
            setNightEmissive(matByName.mat_volc_magma, g, 1.65);
        }
        if (matByName.mat_volc_crest_decal) {
            setDayEmissive(matByName.mat_volc_crest_decal, g, 0.18);
            setNightEmissive(matByName.mat_volc_crest_decal, g, 0.95);
        }
    });

    // 1. Stepped Volcanic Plinth & Lava Vents
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.95), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = markNamedPart(makeMesh('tower_plinth_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.08 * S, 2, 2.4, 0.96), matTrim));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthCollar);

    const lavaVeinGeo = makeRoundedBox(L.collarW - 0.36 * S, 0.05 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const vein = makeMesh(`plinth_lava_vein_${sz > 0 ? 'f' : 'b'}`, lavaVeinGeo, matMagma, false);
        vein.position.set(0, L.plinthH + 0.01 * S, sz * (L.collarD * 0.5 + 0.12 * S));
        animGroup.add(vein);
    }
    lavaVeinGeo.dispose();

    // Grounded Chiseled Basalt Boulders (strictly inside plinth bounds & y >= 0)
    const boulderCoords = [
        [L.plinthW * 0.39, L.plinthD * 0.38, 0.32 * S, 0.26 * S],
        [-L.plinthW * 0.40, L.plinthD * 0.36, 0.28 * S, 0.22 * S],
        [L.plinthW * 0.38, -L.plinthD * 0.39, 0.34 * S, 0.30 * S],
        [-L.plinthW * 0.38, -L.plinthD * 0.38, 0.30 * S, 0.25 * S]
    ];
    for (let i = 0; i < boulderCoords.length; i++) {
        const [bx, bz, br, bh] = boulderCoords[i];
        const rawRock = makeSmoothBlob(br, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: bh / br, scaleZ: 0.95, seed: 101 + i * 17 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(`basalt_boulder_${i + 1}`, rockGeo, matObsidian);
        rock.position.set(bx, L.plinthH + bh * 0.42, bz);
        rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }

    // 2. Tier 1 Tapered Fortress Shaft & Corner Buttresses
    const tier1Shaft = markNamedPart(makeMesh('tower_tier1_shaft', makeRoundedBox(L.t1W, L.t1H, L.t1D, 0.10 * S, 2, 2.4, L.t1Taper), matBasalt));
    tier1Shaft.position.set(0, L.baseWallY + L.t1H * 0.5, 0);
    animGroup.add(tier1Shaft);

    const buttressPts = [
        [-0.24 * S, 0],
        [0.24 * S, 0],
        [0.14 * S, L.t1H * 0.88],
        [-0.18 * S, L.t1H * 0.94]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.36 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matObsidian);
            b.position.set(sx * (L.t1W * 0.48), L.baseWallY - 0.02 * S, sz * (L.t1D * 0.48));
            b.rotation.y = Math.atan2(sx, sz) - Math.PI * 0.25;
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // Tier 1 Cornice Ledge & Iron Belt
    const t1TopW = L.t1W * L.t1Taper;
    const t1TopD = L.t1D * L.t1Taper;
    const t1CorniceY = L.baseWallY + L.t1H;
    const t1Cornice = markNamedPart(makeMesh('tower_tier1_cornice', bakeConvexEdgeHighlight(makeRoundedBox(t1TopW + 0.34 * S, 0.22 * S, t1TopD + 0.34 * S, 0.04 * S, 2, 2.45)), matTrim));
    t1Cornice.position.set(0, t1CorniceY - 0.04 * S, 0);
    animGroup.add(t1Cornice);

    const t1Band = makeMesh('tower_tier1_iron_band', makeRoundedBox(L.t1W * 0.96 + 0.06 * S, 0.14 * S, L.t1D * 0.96 + 0.06 * S, 0.02 * S, 1, 2.5), matIron);
    t1Band.position.set(0, L.baseWallY + L.t1H * 0.58, 0);
    animGroup.add(t1Band);

    // 3. Front Entry Recessed Portal (+Z) & Clamped Braziers
    const portalW = 1.24 * S, portalH = 1.72 * S, portalD = 0.32 * S, portalRecess = 0.20 * S;
    const zWallPortalBot = L.t1D * 0.5;
    const portalCenterZ = zWallPortalBot + portalD * 0.5 - (portalD - portalRecess) + 0.04 * S;
    const portalFrame = markNamedPart(makeMesh('volc_front_portal', makeRecessedPanel(portalW, portalH, portalD, 0.14 * S, portalRecess, 0.025 * S), matObsidian));
    portalFrame.position.set(0, L.baseWallY + portalH * 0.5, portalCenterZ);
    animGroup.add(portalFrame);

    const doorGlowSlot = makeMesh('volc_portal_lava_seam', makeRoundedBox(0.08 * S, portalH - 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.5), matMagma, false);
    doorGlowSlot.position.set(0, L.baseWallY + portalH * 0.5, portalCenterZ - portalD * 0.5 + (portalD - portalRecess) + 0.03 * S);
    animGroup.add(doorGlowSlot);

    const lintelBlock = makeMesh('volc_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(portalW + 0.36 * S, 0.44 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matTrim);
    lintelBlock.position.set(0, L.baseWallY + portalH + 0.18 * S, portalCenterZ + 0.02 * S);
    animGroup.add(lintelBlock);

    mountSurfaceDecal('volc_portal_crest', lintelBlock, crestDecalMat, [0.36 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const entryStep = makeMesh('volc_entry_step', makeRoundedBox(portalW + 0.22 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.5), matTrim);
    entryStep.position.set(0, L.plinthH + 0.07 * S, L.collarD * 0.5 + 0.10 * S);
    animGroup.add(entryStep);

    const brazierProfile = [
        [0, 0], [L.rBrazier * 0.85, 0], [L.rBrazier * 0.62, 0.14 * S],
        [L.rBrazier * 0.46, 0.46 * S], [L.rBrazier * 0.96, 0.62 * S],
        [L.rBrazier * 1.0, 0.74 * S], [L.rBrazier * 0.72, 0.74 * S], [0, 0.64 * S]
    ];
    const brazierGeo = makeLatheProfile(brazierProfile, 10);
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.62, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.75 });
    const brazierX = Math.min(portalW * 0.78, L.plinthW * 0.5 - L.rBrazier - 0.14 * S);
    const brazierZ = Math.min(L.collarD * 0.5 + 0.16 * S, L.plinthD * 0.5 - L.rBrazier - 0.14 * S);
    for (const sgn of [-1, 1]) {
        const bp = makeMesh(`entry_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierGeo, matIron);
        bp.position.set(sgn * brazierX, L.plinthH - 0.02 * S, brazierZ);
        const be = makeMesh(`entry_brazier_ember_${sgn > 0 ? 'l' : 'r'}`, emberGeo, matMagma, false);
        be.position.set(sgn * brazierX, L.plinthH + 0.70 * S, brazierZ);
        animGroup.add(bp, be);
    }
    brazierGeo.dispose();
    emberGeo.dispose();

    // 4. Rear (-Z) Recessed Pressure Hatch + Circular Dial & Magma Intake Pipe
    const hatchW = 0.94 * S, hatchH = 0.94 * S, hatchD = 0.24 * S, hatchRecess = 0.12 * S;
    const hatchY = L.baseWallY + 1.15 * S;
    const hatchBotFrac = (hatchY - hatchH * 0.5 - L.baseWallY) / L.t1H;
    const zWallRear = L.t1D * 0.5 * (1 - (1 - L.t1Taper) * hatchBotFrac);
    const rearHatch = markNamedPart(makeMesh('rear_pressure_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.10 * S, hatchRecess, 0.02 * S, { face: '-z' }), matIron));
    rearHatch.position.set(0, hatchY, -(zWallRear + hatchD * 0.5 - (hatchD - hatchRecess) + 0.03 * S));
    animGroup.add(rearHatch);

    const dialPlateGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.08 * S], [0, 0.08 * S]], 16);
    const dialPlate = makeMesh('rear_pressure_gauge', dialPlateGeo, matBrass);
    dialPlate.rotation.x = -Math.PI * 0.5;
    dialPlate.position.set(0, hatchY, -(zWallRear + 0.16 * S));
    animGroup.add(dialPlate);
    mountSurfaceDecal('rear_gauge_face', dialPlate, dialDecalMat, [L.rDial * 1.78, L.rDial * 1.78], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const intakePipePts = [
        [0, hatchY - 0.36 * S, -(zWallRear + 0.08 * S)],
        [0, hatchY - 0.42 * S, -(zWallRear + 0.44 * S)],
        [0, L.plinthH + 0.16 * S, -(zWallRear + 0.46 * S)],
        [0, L.plinthH - 0.04 * S, -(zWallRear + 0.38 * S)]
    ];
    const intakePipe = makeMesh('rear_magma_intake', makeTaperedTube(intakePipePts, 0.11 * S, 12, 10), matIron);
    animGroup.add(intakePipe);

    // 5. Tier 2 & Tier 3 Stacked Shafts + Lava Embrasures
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.92 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const slitGlowGeo = makeRoundedBox(0.24 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5);

    if (L.tiers >= 2) {
        const t2BaseY = t1CorniceY + 0.04 * S;
        const tier2Shaft = markNamedPart(makeMesh('tower_tier2_shaft', makeRoundedBox(L.t2W, L.t2H, L.t2D, 0.09 * S, 2, 2.4, L.t2Taper), matBasalt));
        tier2Shaft.position.set(0, t2BaseY + L.t2H * 0.5, 0);
        animGroup.add(tier2Shaft);

        const t2TopW = L.t2W * L.t2Taper;
        const t2TopD = L.t2D * L.t2Taper;
        const t2Cornice = makeMesh('tower_tier2_cornice', bakeConvexEdgeHighlight(makeRoundedBox(t2TopW + 0.32 * S, 0.20 * S, t2TopD + 0.32 * S, 0.04 * S, 2, 2.45)), matTrim);
        t2Cornice.position.set(0, t2BaseY + L.t2H - 0.03 * S, 0);
        animGroup.add(t2Cornice);

        const slitY = t2BaseY + L.t2H * 0.50;
        const slitTaper = 1 - (1 - L.t2Taper) * 0.35;
        const slitFaces = [
            [0, L.t2D * 0.5 * slitTaper + 0.04 * S, 0],
            [0, -(L.t2D * 0.5 * slitTaper + 0.04 * S), Math.PI],
            [L.t2W * 0.5 * slitTaper + 0.04 * S, 0, Math.PI * 0.5],
            [-(L.t2W * 0.5 * slitTaper + 0.04 * S), 0, -Math.PI * 0.5]
        ];
        for (let si = 0; si < slitFaces.length; si++) {
            const [sx, sz, ry] = slitFaces[si];
            const sf = makeMesh(`tier2_embrasure_${si + 1}`, slitFrameGeo, matObsidian);
            sf.position.set(sx, slitY, sz);
            sf.rotation.y = ry;
            const sg = makeMesh(`tier2_lava_slit_${si + 1}`, slitGlowGeo, matMagma, false);
            sg.position.set(sx + Math.sin(ry) * 0.02 * S, slitY, sz + Math.cos(ry) * 0.02 * S);
            sg.rotation.y = ry;
            animGroup.add(sf, sg);
        }
    }

    if (L.tiers >= 3) {
        const t3BaseY = t1CorniceY + L.t2H + 0.06 * S;
        const rT3Bot = L.t3W * 0.54;
        const rT3Top = rT3Bot * L.t3Taper;
        const drumGeo = makeLatheProfile([
            [0, 0], [rT3Bot, 0], [rT3Top, L.t3H], [0, L.t3H]
        ], 8);
        const tier3Drum = markNamedPart(makeMesh('tower_tier3_drum', bakeConvexEdgeHighlight(drumGeo), matObsidian));
        tier3Drum.position.set(0, t3BaseY, 0);
        animGroup.add(tier3Drum);

        const spiralGeo = wrapRibbonOnSurface(
            (y, t) => rT3Bot + (rT3Top - rT3Bot) * t,
            t3BaseY + 0.14 * S,
            t3BaseY + L.t3H - 0.14 * S,
            { turns: 1.5, samples: 40, thickness: 0.08 * S, width: 0.14 * S, embed: 0.02 * S, profile: 'strap' }
        );
        const spiralBand = makeMesh('tier3_brass_helix', spiralGeo, matBrass);
        animGroup.add(spiralBand);

        const t3Cap = makeMesh('tower_tier3_cornice', makeLatheProfile([
            [0, 0], [rT3Top + 0.18 * S, 0], [rT3Top + 0.22 * S, 0.18 * S], [0, 0.18 * S]
        ], 8), matTrim);
        t3Cap.position.set(0, t3BaseY + L.t3H - 0.04 * S, 0);
        animGroup.add(t3Cap);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 6. Hero Asymmetric Side Accents (Smelter Chimney on -X/-Z + Hanging Lantern on +X)
    const chimH = L.t1H + L.t2H * 0.72 + 0.65 * S;
    const chimX = -(L.t1W * 0.5 + 0.22 * S);
    const chimZ = -L.t1D * 0.24;
    const chimney = markNamedPart(makeMesh('volc_smelter_chimney', makeRoundedBox(0.56 * S, chimH, 0.56 * S, 0.05 * S, 2, 2.45, 0.86), matBasalt));
    chimney.position.set(chimX, L.baseWallY + chimH * 0.5, chimZ);
    animGroup.add(chimney);

    const chimCap = makeMesh('volc_chimney_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.18 * S, 0.72 * S, 0.03 * S, 2, 2.5)), matIron);
    chimCap.position.set(chimX, L.baseWallY + chimH + 0.06 * S, chimZ);
    const chimGlow = makeMesh('volc_chimney_vent', makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matMagma, false);
    chimGlow.position.set(chimX, L.baseWallY + chimH + 0.14 * S, chimZ);
    animGroup.add(chimCap, chimGlow);

    for (const frac of [0.35, 0.75]) {
        const by = L.baseWallY + chimH * frac;
        makeStrutBetween(`chimney_brace_${frac > 0.5 ? 'hi' : 'lo'}`, [chimX + 0.18 * S, by, chimZ], [-(L.t1W * 0.40), by, chimZ], 0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    }

    const lanternWallX = L.t1W * 0.47;
    const lanternArmY = L.baseWallY + L.t1H * 0.74;
    const lanternTipX = lanternWallX + 0.72 * S;
    makeStrutBetween('lantern_bracket_arm', [lanternWallX - 0.04 * S, lanternArmY, 0.22 * S], [lanternTipX + 0.06 * S, lanternArmY, 0.22 * S], 0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_bracket_diag', [lanternWallX - 0.04 * S, lanternArmY - 0.44 * S, 0.22 * S], [lanternTipX - 0.18 * S, lanternArmY, 0.22 * S], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    for (const dz of [-0.10 * S, 0.10 * S]) {
        makeStrutBetween(`lantern_chain_${dz > 0 ? 'f' : 'b'}`, [lanternTipX - 0.04 * S, lanternArmY, 0.22 * S + dz], [lanternTipX - 0.04 * S, lanternArmY - 0.34 * S, 0.22 * S + dz], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }
    const lanternCap = makeMesh('hanging_lantern_cap', makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lanternTipX - 0.04 * S, lanternArmY - 0.36 * S, 0.22 * S);
    const lanternGlass = makeMesh('hanging_lantern_glass', makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.03 * S, 1, 2.4), matGlass, false);
    lanternGlass.position.set(lanternTipX - 0.04 * S, lanternArmY - 0.54 * S, 0.22 * S);
    const lanternCore = makeMesh('hanging_lantern_core', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matMagma, false);
    lanternCore.position.set(lanternTipX - 0.04 * S, lanternArmY - 0.54 * S, 0.22 * S);
    const lanternBase = makeMesh('hanging_lantern_base', makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternTipX - 0.04 * S, lanternArmY - 0.72 * S, 0.22 * S);
    animGroup.add(lanternCap, lanternGlass, lanternCore, lanternBase);

    // 7. Crown Architecture & Rotating Magma Energy Core (`core_pivot`)
    const crownBaseY = L.topDeckY + (L.tiers >= 3 ? 0.10 * S : 0.04 * S);
    const crownSpan = (L.tiers >= 3 ? L.t3W * 0.96 : (L.tiers === 2 ? L.t2W * L.t2Taper : L.t1W * L.t1Taper)) + 0.18 * S;
    let coreY = crownBaseY + 1.05 * S;
    let roofMountY = crownBaseY + 1.75 * S;

    const hornPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.28 * S, 0.58 * S],
        [0.06 * S, 1.18 * S], [-0.14 * S, 0.72 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.24 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.025 * S }));

    if (crownStyle === 'caldera_brazier') {
        const deckSlab = markNamedPart(makeMesh('crown_caldera_deck', makeRoundedBox(crownSpan, 0.24 * S, crownSpan, 0.05 * S, 2, 2.4), matObsidian));
        deckSlab.position.set(0, crownBaseY + 0.12 * S, 0);
        animGroup.add(deckSlab);

        const calderaBasin = markNamedPart(makeMesh('crown_caldera_basin', makeRecessedPanel(crownSpan * 0.78, 0.28 * S, crownSpan * 0.78, 0.16 * S, 0.18 * S, 0.025 * S, { upAxis: '+y' }), matTrim));
        calderaBasin.position.set(0, crownBaseY + 0.34 * S, 0);
        animGroup.add(calderaBasin);

        const lavaPool = makeMesh('crown_lava_pool', makeRoundedBox(crownSpan * 0.58, 0.06 * S, crownSpan * 0.58, 0.02 * S, 1, 2.5), matMagma, false);
        lavaPool.position.set(0, crownBaseY + 0.38 * S, 0);
        animGroup.add(lavaPool);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const horn = makeMesh(`crown_horn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matObsidian);
                horn.position.set(sx * (crownSpan * 0.42), crownBaseY + 0.20 * S, sz * (crownSpan * 0.42));
                horn.rotation.y = Math.atan2(sx, sz) - Math.PI * 0.25;
                animGroup.add(horn);

                makeStrutBetween(
                    `crown_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * (crownSpan * 0.38), crownBaseY + 0.74 * S, sz * (crownSpan * 0.38)],
                    [sx * (crownSpan * 0.22), crownBaseY + 1.02 * S, sz * (crownSpan * 0.22)],
                    [0.036 * S, 0.022 * S],
                    matBrass,
                    { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        coreY = crownBaseY + 1.12 * S;
        roofMountY = crownBaseY + 1.72 * S;
    } else {
        const spireH = 2.45 * S;
        const rSpireBase = crownSpan * 0.54;
        const spireGeo = makeLatheProfile([
            [0, 0], [rSpireBase, 0], [rSpireBase * 0.76, spireH * 0.32],
            [rSpireBase * 0.42, spireH * 0.70], [rSpireBase * 0.14, spireH * 0.96], [0, spireH]
        ], 8);
        const spireMesh = markNamedPart(makeMesh('crown_obsidian_spire', bakeConvexEdgeHighlight(spireGeo), matObsidian));
        spireMesh.position.set(0, crownBaseY, 0);
        animGroup.add(spireMesh);

        const beaconRing = makeMesh('crown_spire_magma_ring', makeLatheProfile([
            [0, 0], [rSpireBase * 0.56, 0], [rSpireBase * 0.50, 0.22 * S], [0, 0.22 * S]
        ], 8), matMagma, false);
        beaconRing.position.set(0, crownBaseY + spireH * 0.56, 0);
        animGroup.add(beaconRing);

        for (let hi = 0; hi < 4; hi++) {
            const ang = hi * Math.PI * 0.5 + Math.PI * 0.25;
            const horn = makeMesh(`spire_fin_${hi + 1}`, hornGeo, matIron);
            horn.position.set(Math.sin(ang) * rSpireBase * 0.78, crownBaseY + 0.06 * S, Math.cos(ang) * rSpireBase * 0.78);
            horn.rotation.y = ang;
            animGroup.add(horn);
        }
        coreY = crownBaseY + spireH + 0.46 * S;
        roofMountY = crownBaseY + spireH + 0.98 * S;
    }
    hornGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.65 }
    });
    const rawCore = makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore, -L.rCore * 0.18],
        [L.rCore * 0.92, L.rCore * 0.34],
        [0, L.rCore * 1.55]
    ], 6);
    const coreCrystal = markNamedPart(makeMesh('magma_core_crystal', bakeConvexEdgeHighlight(makeFaceted(rawCore)), matMagma, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreHaloGeo = makeLatheProfile([
        [L.rCore * 1.32, -0.04 * S], [L.rCore * 1.48, -0.04 * S],
        [L.rCore * 1.48, 0.04 * S], [L.rCore * 1.32, 0.04 * S],
        [L.rCore * 1.32, -0.04 * S]
    ], 16);
    const coreHalo = makeMesh('magma_core_ring', coreHaloGeo, matBrass, false);
    coreHalo.rotation.z = 0.28;
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreHalo);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.collarD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [chimX, L.baseWallY + chimH + 0.22 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('mount_point_1', animGroup, [0, crownBaseY + 0.32 * S, crownSpan * 0.48], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider([plinth, plinthCollar], { name: 'col_volc_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_volc_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: stone_flux_pauldron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy monolith-stone shoulder pauldron with brass strapping, articulated lames, rotating Flux Core, orbital shards & skinned rear war-ribbon.

export const meta = {
    id: 'stone_flux_pauldron',
    name: 'Stone Flux Pauldron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shoulder', 'articulated_lames', 'energy_core'],
    sceneTags: ['pauldron', 'armor', 'stone', 'flux', 'wearable', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_cyan', options: ['basalt_cyan', 'obsidian_amber', 'alabaster_magenta'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        lameFlare: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasFluxShards: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Flux Guard', values: { colorway: 'basalt_cyan', pauldronsTier: 2, lameFlare: 0.15, hasFluxShards: true, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Mantle', values: { colorway: 'basalt_cyan', pauldronsTier: 1, lameFlare: 0.0, hasFluxShards: false, hasTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossus Aegis', values: { colorway: 'obsidian_amber', pauldronsTier: 3, lameFlare: 0.3, hasFluxShards: true, hasTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Flux', values: { colorway: 'basalt_cyan', pauldronsTier: 2, lameFlare: 0.6, hasFluxShards: true, hasTassel: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Temple Sentinel', values: { colorway: 'alabaster_magenta', pauldronsTier: 1, lameFlare: 0.15, hasFluxShards: false, hasTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_flux_gauntlet', 'runic_basalt_helm', 'flux_conduit_buckler', 'monolith_war_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_cyan', 'obsidian_amber', 'alabaster_magenta'], 'basalt_cyan');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const lameFlare = clamp(options.lameFlare, 0.0, 1.0, 0.15);
    const hasFluxShards = options.hasFluxShards !== undefined ? Boolean(options.hasFluxShards) : true;
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, lameFlare, hasFluxShards, hasTassel, nightMode, scale: S });

    const PALETTES = {
        basalt_cyan: {
            stone: '#5E6672',
            stoneDark: '#434A54',
            brass: '#D4A24C',
            leather: '#5A3A22',
            cloth: '#2F5D8A',
            flux: '#00E5FF'
        },
        obsidian_amber: {
            stone: '#3E424B',
            stoneDark: '#2A2D34',
            brass: '#C6833E',
            leather: '#432B1B',
            cloth: '#9E2B38',
            flux: '#FF9E2C'
        },
        alabaster_magenta: {
            stone: '#D6CFC2',
            stoneDark: '#ABA395',
            brass: '#B8C4D0',
            leather: '#7D5132',
            cloth: '#5B3A7A',
            flux: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_cyan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });
    const tierMul = 0.88 + (pauldronsTier - 1) * 0.13;

    const L = strictLayout({
        S,
        tierMul,
        rCavity: Math.max(0.115 * S, (clr.collarHalfW || 0.12) * 0.56 * S),
        copeW: 0.34 * S * tierMul,
        copeD: 0.32 * S * tierMul,
        copeThick: 0.032 * S * tierMul,
        copeY: 0.115 * S * tierMul,
        crestH: 0.11 * S * tierMul,
        crestLen: 0.27 * S * tierMul,
        lame1Y: 0.015 * S * tierMul,
        lame1X: 0.135 * S * tierMul,
        lame1W: 0.27 * S * tierMul,
        lame1H: 0.135 * S * tierMul,
        lame2Y: -0.095 * S * tierMul,
        lame2X: 0.148 * S * tierMul,
        lame2W: 0.23 * S * tierMul,
        lame2H: 0.115 * S * tierMul,
        coreX: 0.125 * S * tierMul,
        coreY: 0.135 * S * tierMul,
        coreZ: 0.035 * S * tierMul,
        rCore: 0.044 * S * tierMul,
        rRing: 0.072 * S * tierMul,
        rRivet: 0.011 * S,
        rMedallion: 0.042 * S * tierMul,
        rSeal: 0.034 * S * tierMul
    });

    const matStone = makeMat('mat_pauldron_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_pauldron_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_pauldron_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matLeather = makeMat('mat_pauldron_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pauldron_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlux = makeMat('mat_flux_core', 'emissive_core', {
        color: pal.flux, roughness: 0.12, metalness: 0.14,
        emissive: pal.flux, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.flux, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.flux, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalFluxSigil = makeCanvasDecal('decal_flux_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.flux;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.46, cy);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.46, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fillStyle = pal.flux;
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25,
        emissive: pal.flux, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.flux, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.flux, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const decalRearSeal = makeCanvasDecal('decal_rear_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#4B3624';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.52, metalness: 0.30
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_cyan;
        if (matByName.mat_pauldron_stone) matByName.mat_pauldron_stone.color.set(p.stone);
        if (matByName.mat_pauldron_stone_dark) matByName.mat_pauldron_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pauldron_brass) matByName.mat_pauldron_brass.color.set(p.brass);
        if (matByName.mat_pauldron_leather) matByName.mat_pauldron_leather.color.set(p.leather);
        if (matByName.mat_pauldron_cloth) matByName.mat_pauldron_cloth.color.set(p.cloth);
        if (matByName.mat_flux_core) {
            matByName.mat_flux_core.color.set(p.flux);
            setDayEmissive(matByName.mat_flux_core, p.flux, 0.32);
            setNightEmissive(matByName.mat_flux_core, p.flux, 1.55);
        }
        if (matByName.decal_flux_sigil) {
            setDayEmissive(matByName.decal_flux_sigil, p.flux, 0.18);
            setNightEmissive(matByName.decal_flux_sigil, p.flux, 0.95);
        }
    });

    const copeGroup = markNamedPart(makeGroup('pauldron_cope_assembly'));
    animGroup.add(copeGroup);

    // 1. Inner leather cushion liner & piping (wraps shoulder cavity cleanly)
    const linerGeo = makeCurvedPatch(L.copeW * 0.88, L.copeD * 0.88, 0.018 * S, 1.85, 1.65, { segX: 12, segY: 12, oval: 0.55 });
    const linerMesh = markNamedPart(makeMesh('pauldron_leather_liner', linerGeo, matLeather));
    linerMesh.rotation.set(-Math.PI * 0.5, 0, -0.34);
    linerMesh.position.set(0.015 * S, L.copeY - 0.018 * S, 0);
    copeGroup.add(linerMesh);

    const strapPts = [
        [-0.08 * S, 0.08 * S, 0.105 * S],
        [-0.01 * S, 0.02 * S, 0.135 * S],
        [0.05 * S, -0.05 * S, 0.11 * S],
        [0.06 * S, -0.08 * S, 0.0],
        [0.05 * S, -0.05 * S, -0.11 * S],
        [-0.01 * S, 0.02 * S, -0.135 * S],
        [-0.08 * S, 0.08 * S, -0.105 * S]
    ];
    const harnessStrap = markNamedPart(makeMesh('shoulder_harness_strap', makeTaperedTube(strapPts, 0.016 * S, 20, 8, { profile: 'strap', aspect: 0.38 }), matLeather));
    copeGroup.add(harnessStrap);

    const buckleFrame = markNamedPart(makeMesh('harness_buckle_frame', makeRoundedBox(0.044 * S, 0.054 * S, 0.020 * S, 0.006 * S, 2, 2.3), matBrass));
    buckleFrame.position.set(-0.045 * S, 0.048 * S, 0.122 * S);
    buckleFrame.rotation.set(0.18, -0.38, 0.25);
    const bucklePin = makeMesh('harness_buckle_pin', makeRoundedBox(0.036 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.2), matBrass);
    bucklePin.position.copy(buckleFrame.position);
    bucklePin.rotation.copy(buckleFrame.rotation);
    copeGroup.add(buckleFrame, bucklePin);

    // 2. Primary monolith stone cope & layered chamfered cap
    const copeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.copeW, L.copeD, L.copeThick, 1.75, 1.55, { segX: 14, segY: 14, oval: 0.45 }), 0.14, 0.45);
    const copeMesh = markNamedPart(makeMesh('pauldron_stone_cope', copeGeo, matStone));
    copeMesh.rotation.set(-Math.PI * 0.5, 0, -0.34);
    copeMesh.position.set(0.028 * S, L.copeY, 0);
    copeGroup.add(copeMesh);

    const overPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.copeW * 0.74, L.copeD * 0.76, 0.024 * S * L.tierMul, 1.50, 1.35, { segX: 10, segY: 10, oval: 0.28 }), 0.16, 0.45);
    const overPlate = markNamedPart(makeMesh('pauldron_upper_slab', overPlateGeo, matStoneDark));
    overPlate.rotation.set(-Math.PI * 0.5, 0, -0.34);
    overPlate.position.set(0.036 * S, L.copeY + 0.024 * S * L.tierMul, 0);
    copeGroup.add(overPlate);

    // 3. Chiseled dorsal monolith crest & carved flux rune conduit
    const crestShape = [
        [-L.crestLen * 0.52, 0],
        [-L.crestLen * 0.36, L.crestH * 0.78],
        [L.crestLen * 0.06, L.crestH],
        [L.crestLen * 0.44, L.crestH * 0.68],
        [L.crestLen * 0.52, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestShape, 0.056 * S * L.tierMul, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16, 0.42);
    const crestMesh = markNamedPart(makeMesh('pauldron_monolith_crest', crestGeo, matStone));
    crestMesh.position.set(0.012 * S, L.copeY + 0.036 * S * L.tierMul, 0);
    crestMesh.rotation.set(0, 0, -0.22);
    copeGroup.add(crestMesh);

    const runeConduit = makeMesh('crest_flux_channel', makeRoundedBox(0.064 * S * L.tierMul, 0.016 * S, L.crestLen * 0.58, 0.005 * S, 1, 2.2), matFlux, false);
    runeConduit.position.set(0.018 * S, L.copeY + 0.088 * S * L.tierMul, 0);
    runeConduit.rotation.set(0, 0, -0.22);
    copeGroup.add(runeConduit);

    // 4. Inner gorget collar guard (neck-side raised lip)
    const gorgetShape = [
        [-0.115 * S * L.tierMul, 0],
        [-0.092 * S * L.tierMul, 0.095 * S * L.tierMul],
        [0, 0.118 * S * L.tierMul],
        [0.092 * S * L.tierMul, 0.095 * S * L.tierMul],
        [0.115 * S * L.tierMul, 0]
    ];
    const gorgetGeo = makeBeveledExtrude(gorgetShape, 0.028 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const gorgetMesh = markNamedPart(makeMesh('pauldron_gorget_guard', gorgetGeo, matBrass));
    gorgetMesh.position.set(-0.105 * S * L.tierMul, L.copeY + 0.006 * S, 0);
    gorgetMesh.rotation.set(0, 0, 0.24);
    copeGroup.add(gorgetMesh);

    // 5. Heavy brass trim ribs & front/rear corner buttresses
    for (const [idx, zSgn] of [1, -1].entries()) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const archPts = [
            [-0.09 * S * L.tierMul, L.copeY + 0.022 * S, zSgn * 0.125 * S * L.tierMul],
            [0.025 * S * L.tierMul, L.copeY + 0.044 * S, zSgn * 0.145 * S * L.tierMul],
            [0.135 * S * L.tierMul, L.copeY - 0.015 * S, zSgn * 0.128 * S * L.tierMul]
        ];
        const trimBand = makeMesh(`brass_trim_arch_${tag}`, makeTaperedTube(archPts, 0.015 * S, 12, 8, { profile: 'd_trim', aspect: 0.65 }), matBrass);
        copeGroup.add(trimBand);

        const buttress = makeMesh(`stone_buttress_${tag}`, makeRoundedBox(0.075 * S * L.tierMul, 0.056 * S * L.tierMul, 0.042 * S, 0.010 * S, 2, 2.3), matStoneDark);
        buttress.position.set(0.088 * S * L.tierMul, L.copeY + 0.010 * S, zSgn * 0.122 * S * L.tierMul);
        buttress.rotation.set(zSgn * 0.18, 0, -0.35 + (idx === 0 ? 0.02 : -0.02));
        copeGroup.add(buttress);

        for (let r = 0; r < 3; r++) {
            const frac = (r - 1) * 0.078 * S * L.tierMul;
            const rivet = makeMesh(`cope_rivet_${tag}_${r + 1}`, makeRoundedBox(L.rRivet * 1.9, L.rRivet * 1.4, L.rRivet * 1.9, L.rRivet * 0.55, 1, 2.3), matBrass);
            rivet.position.set(0.025 * S + frac, L.copeY + 0.036 * S - Math.abs(frac) * 0.28, zSgn * (0.142 * S * L.tierMul));
            rivet.rotation.set(zSgn * 0.35, 0, -0.30);
            copeGroup.add(rivet);
        }
    }

    // 6. Front brass sigil medallion + decal & rear exhaust vent bay + forge seal
    const frontMedallion = markNamedPart(makeMesh('front_sigil_medallion', makeRoundedBox(L.rMedallion * 2.1, L.rMedallion * 2.1, 0.022 * S, 0.008 * S, 2, 2.4), matBrass));
    frontMedallion.position.set(0.035 * S * L.tierMul, L.copeY + 0.028 * S, 0.155 * S * L.tierMul);
    frontMedallion.rotation.set(-0.26, 0.14, -0.18);
    copeGroup.add(frontMedallion);
    mountSurfaceDecal('decal_front_sigil_mesh', frontMedallion, decalFluxSigil, [L.rMedallion * 1.75, L.rMedallion * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearVentPanel = markNamedPart(makeMesh('rear_flux_vent_bay', makeRecessedPanel(0.115 * S * L.tierMul, 0.068 * S * L.tierMul, 0.032 * S, 0.012 * S, 0.015 * S, 0.005 * S, { upAxis: '-z' }), matStoneDark));
    rearVentPanel.position.set(0.030 * S * L.tierMul, L.copeY + 0.018 * S, -0.148 * S * L.tierMul);
    rearVentPanel.rotation.set(0.24, -0.12, -0.20);
    copeGroup.add(rearVentPanel);

    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(`rear_vent_louver_${v + 1}`, makeRoundedBox(0.082 * S * L.tierMul, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2), matBrass);
        louver.position.set(0, (v - 1) * 0.017 * S, -0.008 * S);
        rearVentPanel.add(louver);
    }

    const rearVentGlow = makeMesh('rear_vent_flux_glow', makeRoundedBox(0.072 * S * L.tierMul, 0.036 * S * L.tierMul, 0.008 * S, 0.002 * S, 1, 2.0), matFlux, false);
    rearVentGlow.position.set(0, 0, -0.003 * S);
    rearVentPanel.add(rearVentGlow);

    // 7. Recessed Flux Core Cradle + rotating core_pivot & ring_1_pivot
    const cradleBay = markNamedPart(makeMesh('flux_core_cradle', makeRecessedPanel(0.036 * S, 0.135 * S * L.tierMul, 0.135 * S * L.tierMul, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }), matBrass));
    cradleBay.position.set(L.coreX - 0.018 * S, L.coreY - 0.018 * S, L.coreZ);
    cradleBay.rotation.set(0, 0, 0.56);
    copeGroup.add(cradleBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.coreX + 0.018 * S, L.coreY + 0.012 * S, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.2 }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_flare_offset', {
        rot: [0, 0, -0.45],
        pos: [lameFlare * 0.022 * S, lameFlare * 0.018 * S, 0]
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGemGeo.scale(0.88, 1.38, 0.88);
    const coreGem = markNamedPart(makeMesh('flux_core_crystal', coreGemGeo, matFlux, false));
    coreOffset.add(coreGem);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', corePivot, [0, 0, 0], {
        role: 'flux_gimbal', kind: 'rigid_pivot', order: 'XYZ', axes: ['z', 'x'],
        limitsDeg: { z: [-360, 360], x: [-25, 25] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', {
        rot: [0.35 + lameFlare * 0.25, 0, -0.45],
        pos: [lameFlare * 0.022 * S, lameFlare * 0.018 * S, 0]
    });
    const ringPts = [];
    const ringSegs = 16;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0]);
    }
    const fluxRing = markNamedPart(makeMesh('flux_stabilizer_ring', makeTaperedTube(ringPts, 0.009 * S, 24, 8, { closed: true, profile: 'rect', aspect: 0.65 }), matBrass));
    ringOffset.add(fluxRing);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 2;
        const lug = makeMesh(`flux_ring_lug_${k + 1}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2), matBrass);
        lug.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
        lug.rotation.z = ang;
        ringOffset.add(lug);
    }

    // 8. Articulated lower stone armor lames (hinged on zeroed Z-pivots, preview flare in offset group)
    const lameUpperPivot = markNamedPart(mountPivotAtLocal('lame_upper_pivot', animGroup, [L.lame1X, L.lame1Y + 0.045 * S, 0], {
        role: 'armor_lame_upper', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-12, 38] }, defaultOpenRatio: lameFlare
    }));
    const lameUpperOffset = makeOffsetGroup(lameUpperPivot, 'lame_upper_offset', {
        rot: [0, 0, lameFlare * 0.42]
    });
    const lame1Geo = bakeConvexEdgeHighlight(makeCurvedPatch(L.lame1W, L.lame1H, 0.026 * S * L.tierMul, 1.35, 0.45, { segX: 10, segY: 6, oval: 0.22 }), 0.14, 0.45);
    const lame1Mesh = markNamedPart(makeMesh('pauldron_lame_upper', lame1Geo, matStone));
    lame1Mesh.rotation.set(0, Math.PI * 0.5, 0);
    lame1Mesh.position.set(0.018 * S, -L.lame1H * 0.45, 0);
    lameUpperOffset.add(lame1Mesh);

    const lame1Trim = makeMesh('lame_upper_brass_trim', makeRoundedBox(0.032 * S, 0.018 * S, L.lame1W * 0.96, 0.006 * S, 2, 2.3), matBrass);
    lame1Trim.position.set(0.024 * S, -L.lame1H * 0.84, 0);
    const lame1HingeF = makeMesh('lame_upper_hinge_front', makeRoundedBox(0.028 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.3), matBrass);
    lame1HingeF.position.set(0.012 * S, -0.005 * S, 0.095 * S * L.tierMul);
    const lame1HingeR = makeMesh('lame_upper_hinge_rear', makeRoundedBox(0.028 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.3), matBrass);
    lame1HingeR.position.set(0.012 * S, -0.005 * S, -0.095 * S * L.tierMul);
    const lame1Rune = makeMesh('lame_upper_flux_strip', makeRoundedBox(0.010 * S, 0.056 * S, 0.016 * S, 0.003 * S, 1, 2.0), matFlux, false);
    lame1Rune.position.set(0.031 * S * L.tierMul, -L.lame1H * 0.42, 0);
    lameUpperOffset.add(lame1Trim, lame1HingeF, lame1HingeR, lame1Rune);

    const lameLowerPivot = markNamedPart(mountPivotAtLocal('lame_lower_pivot', lameUpperOffset, [0.010 * S, -L.lame1H * 0.82, 0], {
        role: 'armor_lame_lower', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-15, 42] }, defaultOpenRatio: lameFlare
    }));
    const lameLowerOffset = makeOffsetGroup(lameLowerPivot, 'lame_lower_offset', {
        rot: [0, 0, lameFlare * 0.36]
    });
    const lame2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(L.lame2W, L.lame2H, 0.022 * S * L.tierMul, 1.25, 0.38, { segX: 10, segY: 6, oval: 0.25 }), 0.14, 0.45);
    const lame2Mesh = markNamedPart(makeMesh('pauldron_lame_lower', lame2Geo, matStoneDark));
    lame2Mesh.rotation.set(0, Math.PI * 0.5, 0);
    lame2Mesh.position.set(0.014 * S, -L.lame2H * 0.46, 0);
    lameLowerOffset.add(lame2Mesh);

    const lame2Trim = makeMesh('lame_lower_brass_trim', makeRoundedBox(0.028 * S, 0.016 * S, L.lame2W * 0.94, 0.005 * S, 2, 2.3), matBrass);
    lame2Trim.position.set(0.020 * S, -L.lame2H * 0.85, 0);
    const lame2Spike = makeMesh('lame_lower_center_stud', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matBrass);
    lame2Spike.position.set(0.028 * S * L.tierMul, -L.lame2H * 0.46, 0);
    lameLowerOffset.add(lame2Trim, lame2Spike);

    // 9. Optional Structure Knob #1: Orbital floating runic basalt shards + dorsal flux pylon
    if (hasFluxShards) {
        const pylon = markNamedPart(makeMesh('dorsal_flux_pylon', makeRoundedBox(0.044 * S, 0.072 * S * L.tierMul, 0.044 * S, 0.009 * S, 2, 2.3, 0.72), matStoneDark));
        pylon.position.set(-0.045 * S * L.tierMul, L.copeY + 0.068 * S * L.tierMul, -0.055 * S * L.tierMul);
        pylon.rotation.set(-0.18, 0.25, 0.22);
        const pylonCap = makeMesh('dorsal_pylon_flux_cap', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matFlux, false);
        pylonCap.position.set(0, 0.042 * S * L.tierMul, 0);
        pylon.add(pylonCap);
        copeGroup.add(pylon);

        const shardOrbit = markNamedPart(mountPivotAtLocal('orb_shards_pivot', animGroup, [L.coreX * 0.55, L.copeY + 0.14 * S * L.tierMul, 0], {
            role: 'vfx_orbit', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
        }));
        const shardSpecs = [
            { pos: [0.095 * S, 0.032 * S, 0.068 * S], sc: [0.022 * S, 0.048 * S, 0.018 * S], rot: [0.22, 0.4, -0.28] },
            { pos: [0.042 * S, 0.062 * S, -0.082 * S], sc: [0.019 * S, 0.040 * S, 0.017 * S], rot: [-0.26, -0.5, 0.18] },
            { pos: [-0.078 * S, 0.044 * S, 0.048 * S], sc: [0.017 * S, 0.034 * S, 0.015 * S], rot: [0.15, 0.9, 0.32] }
        ];
        for (let i = 0; i < shardSpecs.length; i++) {
            const sp = shardSpecs[i];
            const sGeo = makeFaceted(new THREE.OctahedronGeometry(1.0, 0));
            sGeo.scale(sp.sc[0], sp.sc[1], sp.sc[2]);
            const shardMesh = makeMesh(`flux_stone_shard_${i + 1}`, sGeo, matStone);
            shardMesh.position.set(sp.pos[0], sp.pos[1] + (rand() - 0.5) * 0.008 * S, sp.pos[2]);
            shardMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            shardMesh.userData.allowFloat = true;
            const shardPip = makeMesh(`flux_shard_pip_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matFlux, false);
            shardPip.position.set(0, -sp.sc[1] * 0.72, 0);
            shardPip.userData.allowFloat = true;
            shardMesh.add(shardPip);
            shardOrbit.add(shardMesh);
        }
    }

    // 10. Optional Structure Knob #2: Rear brass seal medallion + skinned heraldic war-ribbon
    if (hasTassel) {
        const rearSeal = markNamedPart(makeMesh('rear_heraldic_seal', makeRoundedBox(L.rSeal * 2.0, L.rSeal * 2.0, 0.020 * S, 0.007 * S, 2, 2.4), matBrass));
        rearSeal.position.set(0.018 * S, -L.lame1H * 0.56, -0.105 * S * L.tierMul);
        rearSeal.rotation.set(0.12, -0.35, 0);
        lameUpperOffset.add(rearSeal);
        mountSurfaceDecal('decal_rear_seal_mesh', rearSeal, decalRearSeal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.115 * S * L.tierMul, L.lame1Y - 0.02 * S, -0.112 * S * L.tierMul], {
            role: 'cloth_tassel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 45], z: [-25, 25] }
        }));
        const tasselPts = [
            [0, 0.012 * S, 0],
            [0.014 * S, -0.075 * S, -0.022 * S],
            [0.026 * S, -0.165 * S, -0.036 * S],
            [0.034 * S, -0.255 * S, -0.028 * S]
        ];
        const tasselRig = makeSkinnedTube('heraldic_war_ribbon', tasselPts, [0.028 * S, 0.034 * S, 0.030 * S, 0.012 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 0.20, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
        const ribbonTipCap = makeMesh('war_ribbon_brass_tip', makeRoundedBox(0.024 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2), matBrass);
        ribbonTipCap.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(ribbonTipCap);
    }

    // 11. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('flux_vfx_anchor', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_pauldron_cope', type: 'box', parentNode: animGroup,
        center: [0.03 * S, L.copeY + 0.02 * S, 0],
        halfExtents: [L.copeW * 0.52, 0.11 * S * L.tierMul, L.copeD * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pauldron_lames', type: 'box', parentNode: lameUpperPivot,
        center: [0.02 * S, -L.lame1H * 0.95, 0],
        halfExtents: [0.045 * S * L.tierMul, L.lame1H * 0.95, L.lame1W * 0.48],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_flux_core', type: 'sphere', parentNode: corePivot,
        center: [0, 0, 0], radius: L.rRing * 1.05,
        layer: 'equipment'
    });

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
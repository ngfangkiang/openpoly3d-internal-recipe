// Asset: sapphire_signet_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RPG royal sapphire signet ring with faceted dual-layer gem, octagonal gallery bezel, optional shoulder filigree, and velvet display cushion plinth.
// Rig: handheld_showcase (anim_root -> signet_head_group -> core_pivot) | Socket: pickup_center (pickup)

export const meta = {
    id: 'sapphire_signet_ring',
    name: 'Sapphire Signet Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_jewelry', 'royal_signet'],
    sceneTags: ['ring', 'signet', 'sapphire', 'gem', 'jewelry', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_gold', 'silver_platinum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasCushionStand: { type: 'boolean', group: 'structure', default: true },
        hasSideFiligree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Sapphire Signet',
            values: { metalFinish: 'royal_gold', accentColor: '', bandWidth: 1.0, hasCushionStand: true, hasSideFiligree: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Band',
            values: { metalFinish: 'silver_platinum', accentColor: '', bandWidth: 0.80, hasCushionStand: false, hasSideFiligree: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Crown Signet',
            values: { metalFinish: 'royal_gold', accentColor: '', bandWidth: 1.25, hasCushionStand: true, hasSideFiligree: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Starlight Ring',
            values: { metalFinish: 'silver_platinum', accentColor: '#00E5FF', bandWidth: 1.05, hasCushionStand: true, hasSideFiligree: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Ruby Signet',
            values: { metalFinish: 'rose_gold', accentColor: '#FF3B6B', bandWidth: 1.15, hasCushionStand: false, hasSideFiligree: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'royal_crown_relic', 'arcane_amulet_pendant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'rose_gold', 'silver_platinum'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.75, 1.30, 1.0);
    const hasCushionStand = options.hasCushionStand !== undefined ? Boolean(options.hasCushionStand) : true;
    const hasSideFiligree = options.hasSideFiligree !== undefined ? Boolean(options.hasSideFiligree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, bandWidth, hasCushionStand, hasSideFiligree, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'legendary'
    });

    const METAL_PALETTES = {
        royal_gold: { metal: '#E0AE46', recess: '#7B5822', velvet: '#5E1B30', wood: '#5A3720', gem: '#1B5BE0', crystal: '#5AA4FF' },
        rose_gold: { metal: '#DC9A84', recess: '#7A4C3E', velvet: '#3B1E3E', wood: '#523026', gem: '#2458D6', crystal: '#6BAEFF' },
        silver_platinum: { metal: '#C6D2DE', recess: '#566270', velvet: '#1D2F52', wood: '#3A322E', gem: '#1664EB', crystal: '#6CC4FF' }
    };
    const pal = METAL_PALETTES[metalFinish] || METAL_PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const rRingVal = 0.138 * S;
    const shankThickBotVal = 0.022 * S;
    const plinthBaseHVal = 0.062 * S;
    const cushionSlotYVal = 0.068 * S;
    const ringCenterYVal = hasCushionStand
        ? cushionSlotYVal + rRingVal + shankThickBotVal * 0.42
        : rRingVal + shankThickBotVal * 0.5;

    const L = strictLayout({
        S,
        bandWidth,
        rRing: rRingVal,
        shankThickBot: shankThickBotVal,
        shankThickTop: 0.042 * S,
        bandWBot: 0.050 * S * bandWidth,
        bandWTop: 0.126 * S * bandWidth,
        bezelTilt: 0.42,
        ringCenterY: ringCenterYVal,
        rBezelOuter: 0.072 * S * Math.min(1.16, 0.72 + 0.28 * bandWidth),
        bezelH: 0.056 * S,
        rGem: 0.054 * S * Math.min(1.16, 0.72 + 0.28 * bandWidth),
        gemH: 0.036 * S,
        plinthW: 0.34 * S,
        plinthD: 0.34 * S,
        plinthBaseH: plinthBaseHVal,
        cushionTopY: 0.102 * S,
        cushionSlotY: cushionSlotYVal
    });

    const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRecess = makeMat('mat_ring_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.52
    });
    const matSapphireCore = makeMat('mat_sapphire_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matSapphireCrystal = makeMat('mat_sapphire_crystal', 'glass_clear', {
        color: crystalHex, roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matAccentDiamond = makeMat('mat_accent_diamond', 'primary_surface', {
        color: '#ECF5FF', roughness: 0.10, metalness: 0.24
    });
    const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });

    const matPlaqueDecal = makeCanvasDecal('mat_signet_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3C2812';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#F7DC8C';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#F7DC8C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.lineTo(w * 0.5 + 24, 88);
        ctx.lineTo(w * 0.5 + 52, 62);
        ctx.lineTo(w * 0.5 + 38, 108);
        ctx.lineTo(w * 0.5 - 38, 108);
        ctx.lineTo(w * 0.5 - 52, 62);
        ctx.lineTo(w * 0.5 - 24, 88);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFF0B8';
        ctx.fillText('ROYAL SIGNET', w * 0.5, h * 0.66, w - 84);

        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('SAPPHIRE SEAL', w * 0.5, h * 0.83, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.38, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = METAL_PALETTES[applied.metalFinish] || METAL_PALETTES.royal_gold;
        const gHex = rHex(applied.accentColor, p.gem);
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_recess) matByName.mat_ring_recess.color.set(p.recess);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_sapphire_crystal) matByName.mat_sapphire_crystal.color.set(cHex);
        if (matByName.mat_sapphire_core) {
            matByName.mat_sapphire_core.color.set(gHex);
            setDayEmissive(matByName.mat_sapphire_core, gHex, 0.28);
            setNightEmissive(matByName.mat_sapphire_core, gHex, 1.45);
        }
    });

    const evalShankFactor = (theta) => {
        let d = theta - L.bezelTilt;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        const c = 0.5 * (1 + Math.cos(d));
        return Math.pow(c, 1.55);
    };

    const evalBandHalfW = (theta) => 0.5 * (L.bandWBot + (L.bandWTop - L.bandWBot) * evalShankFactor(theta));
    const evalShankThick = (theta) => L.shankThickBot + (L.shankThickTop - L.shankThickBot) * evalShankFactor(theta);

    // Comfort-fit D-section profile for the cathedral signet shank
    const dSectionProfile = [];
    const profSeg = 14;
    for (let i = 0; i < profSeg; i++) {
        const a = (i / profSeg) * Math.PI * 2;
        const px = Math.cos(a);
        const pyRaw = Math.sin(a);
        const py = pyRaw >= 0 ? pyRaw * 1.08 : pyRaw * 0.62;
        dSectionProfile.push([px, py]);
    }

    const loopPts = [];
    const loopStations = [];
    const loopCount = 32;
    for (let i = 0; i < loopCount; i++) {
        const t = i / loopCount;
        const theta = t * Math.PI * 2;
        const y = L.ringCenterY + L.rRing * Math.cos(theta);
        const z = L.rRing * Math.sin(theta);
        loopPts.push([0, y, z]);
        loopStations.push({
            t,
            profile: dSectionProfile,
            scaleX: evalBandHalfW(theta),
            scaleY: evalShankThick(theta) * 0.5
        });
    }

    const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(loopPts, loopStations, {
        closed: true,
        tubularSeg: 36,
        radialSeg: 14,
        normalHint: [1, 0, 0]
    }));
    animGroup.add(markNamedPart(makeMesh('ring_shank_main', shankGeo, matMetal)));
    shankGeo.dispose();

    // Left and right stepped comfort-fit edge rims
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const rimPts = [];
        const rimRadii = [];
        for (let i = 0; i < 28; i++) {
            const theta = (i / 28) * Math.PI * 2;
            const halfW = evalBandHalfW(theta);
            const thick = evalShankThick(theta);
            const rOuter = L.rRing + thick * 0.22;
            rimPts.push([sgn * (halfW * 0.88), L.ringCenterY + rOuter * Math.cos(theta), rOuter * Math.sin(theta)]);
            rimRadii.push(0.0068 * S + 0.0032 * S * evalShankFactor(theta));
        }
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, rimRadii, 28, 6, { closed: true, profile: 'round' }));
        animGroup.add(markNamedPart(makeMesh(`ring_shank_rim_${sideTag}`, rimGeo, matMetal)));
        rimGeo.dispose();
    }

    // Recessed inner oxidized hallmark band on rear-bottom arc
    const hallPts = [];
    for (let i = 0; i <= 10; i++) {
        const theta = L.bezelTilt + Math.PI * (0.65 + 0.70 * (i / 10));
        const rInner = L.rRing - evalShankThick(theta) * 0.28;
        hallPts.push([0, L.ringCenterY + rInner * Math.cos(theta), rInner * Math.sin(theta)]);
    }
    const hallGeo = makeTaperedTube(hallPts, 0.009 * S, 12, 6, { profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh('ring_inner_hallmark', hallGeo, matRecess));
    hallGeo.dispose();

    // Signet Head Group aligned to outward normal at bezelTilt
    const signetGroup = makeGroup('signet_head_group');
    signetGroup.position.set(0, L.ringCenterY + L.rRing * Math.cos(L.bezelTilt), L.rRing * Math.sin(L.bezelTilt));
    signetGroup.rotation.set(L.bezelTilt, 0, 0);
    animGroup.add(signetGroup);

    // Octagonal gallery bezel base embedded into top of shank
    const bezelBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rBezelOuter * 0.86, -0.022 * S],
        [L.rBezelOuter * 1.06, L.bezelH * 0.42],
        [L.rBezelOuter * 0.98, L.bezelH * 0.84],
        [L.rBezelOuter * 0.76, L.bezelH * 0.84],
        [0, L.bezelH * 0.56]
    ], 8)));
    signetGroup.add(markNamedPart(makeMesh('signet_bezel_base', bezelBaseGeo, matMetal)));
    bezelBaseGeo.dispose();

    // Dark recessed inner gem bed for PBR roughness contrast and deep sapphire backing
    const bezelRecessGeo = makeFaceted(makeLatheProfile([
        [0, L.bezelH * 0.54],
        [L.rBezelOuter * 0.76, L.bezelH * 0.54],
        [L.rBezelOuter * 0.82, L.bezelH * 0.88],
        [0, L.bezelH * 0.88]
    ], 8));
    signetGroup.add(makeMesh('signet_bezel_recess', bezelRecessGeo, matRecess));
    bezelRecessGeo.dispose();

    // Upper stepped bezel collar lip
    const bezelCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rBezelOuter * 0.78, L.bezelH * 0.78],
        [L.rBezelOuter * 1.04, L.bezelH * 0.82],
        [L.rBezelOuter * 1.00, L.bezelH * 1.04],
        [L.rBezelOuter * 0.82, L.bezelH * 1.04],
        [L.rBezelOuter * 0.78, L.bezelH * 0.86]
    ], 8)));
    signetGroup.add(markNamedPart(makeMesh('signet_bezel_collar', bezelCollarGeo, matMetal)));
    bezelCollarGeo.dispose();

    // Standard Energy Core Pivot for the hero faceted sapphire
    const corePivot = mountPivotAtLocal('core_pivot', signetGroup, [0, L.bezelH * 0.90, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    // Inner opaque faceted sapphire core (glTF 2.0 zero-flicker parity + localized night glow)
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.008 * S],
        [L.rGem * 0.62, -0.004 * S],
        [L.rGem * 0.84, L.gemH * 0.34],
        [L.rGem * 0.64, L.gemH * 0.74],
        [L.rGem * 0.44, L.gemH * 0.84],
        [0, L.gemH * 0.84]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('sapphire_core_gem', coreGemGeo, matSapphireCore, false)));
    coreGemGeo.dispose();

    // Outer translucent emerald/octagon-cut sapphire crystal crown
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.006 * S],
        [L.rGem * 0.76, -0.004 * S],
        [L.rGem * 1.02, L.gemH * 0.38],
        [L.rGem * 0.84, L.gemH * 0.82],
        [L.rGem * 0.60, L.gemH * 1.06],
        [0, L.gemH * 1.06]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('sapphire_outer_crystal', outerCrystalGeo, matSapphireCrystal, false)));
    outerCrystalGeo.dispose();

    // 4 chunky corner prongs gripping the faceted sapphire crown
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const rBase = L.rBezelOuter * 0.96;
        const rMid = L.rGem * 1.04;
        const rTip = L.rGem * 0.72;
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [c * rBase, L.bezelH * 0.52, s * rBase],
            [c * rMid, L.bezelH * 1.02, s * rMid],
            [c * (rMid * 0.96), L.bezelH * 0.90 + L.gemH * 0.76, s * (rMid * 0.96)],
            [c * rTip, L.bezelH * 0.90 + L.gemH * 0.94, s * rTip]
        ], [0.011 * S, 0.010 * S, 0.0085 * S, 0.0065 * S], 10, 6));
        signetGroup.add(markNamedPart(makeMesh(`signet_prong_${i + 1}`, prongGeo, matMetal)));
        prongGeo.dispose();
    }

    // 8 chunky milgrain bezel studs around the octagonal gallery rim
    const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rBeadPos = L.rBezelOuter * 1.02;
        const bead = makeMesh(`signet_milgrain_${i + 1}`, beadGeo, matMetal);
        bead.position.set(Math.cos(a) * rBeadPos, L.bezelH * 0.68, Math.sin(a) * rBeadPos);
        signetGroup.add(bead);
    }
    beadGeo.dispose();

    // Optional Shoulder Filigree Scrolls & Side Accent Diamonds
    if (hasSideFiligree) {
        for (const [dirTag, dirSgn] of [['fwd', 1], ['aft', -1]]) {
            const shoulderTheta = L.bezelTilt + dirSgn * 0.56;
            const rSurface = L.rRing + evalShankThick(shoulderTheta) * 0.44;
            const halfW = evalBandHalfW(shoulderTheta);

            // Center shoulder collet cup + faceted accent diamond
            const colletGroup = makeGroup(`shoulder_accent_${dirTag}`);
            colletGroup.position.set(0, L.ringCenterY + rSurface * Math.cos(shoulderTheta), rSurface * Math.sin(shoulderTheta));
            colletGroup.rotation.set(shoulderTheta, 0, 0);
            animGroup.add(colletGroup);

            const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.008 * S], [0.019 * S, -0.008 * S], [0.022 * S, 0.012 * S], [0.014 * S, 0.012 * S], [0, 0.004 * S]
            ], 8));
            colletGroup.add(makeMesh(`shoulder_collet_${dirTag}`, colletGeo, matMetal));
            colletGeo.dispose();

            const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0.002 * S], [0.014 * S, 0.010 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
            ], 6)));
            colletGroup.add(makeMesh(`shoulder_diamond_${dirTag}`, sideGemGeo, matAccentDiamond));
            sideGemGeo.dispose();

            // Twin flanking filigree scroll reliefs on left and right sides of each shoulder
            for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
                const scrollPts = [];
                for (let k = 0; k <= 6; k++) {
                    const u = k / 6;
                    const th = L.bezelTilt + dirSgn * (0.34 + u * 0.72);
                    const rS = L.rRing + evalShankThick(th) * 0.42;
                    const xS = sgn * (evalBandHalfW(th) * (0.42 + 0.30 * Math.sin(u * Math.PI)));
                    scrollPts.push([xS, L.ringCenterY + rS * Math.cos(th), rS * Math.sin(th)]);
                }
                const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.008 * S, 0.0095 * S, 0.007 * S, 0.0055 * S], 10, 6, { profile: 'd_trim' }));
                animGroup.add(makeMesh(`shoulder_filigree_${dirTag}_${sideTag}`, scrollGeo, matMetal));
                scrollGeo.dispose();

                const sideStudGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
                const sideStud = makeMesh(`shoulder_stud_${dirTag}_${sideTag}`, sideStudGeo, matRecess);
                sideStud.position.set(sgn * halfW * 0.62, L.ringCenterY + (rSurface + 0.003 * S) * Math.cos(shoulderTheta), (rSurface + 0.003 * S) * Math.sin(shoulderTheta));
                animGroup.add(sideStud);
                sideStudGeo.dispose();
            }
        }
    }

    // Optional Royal Velvet Cushion Display Plinth
    if (hasCushionStand) {
        const standGroup = makeGroup('display_plinth_group');
        animGroup.add(standGroup);

        // Dark walnut display base box resting flat on y = 0
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.012 * S, 2, 2.4, 0.94));
        const plinthMesh = markNamedPart(makeMesh('plinth_wood_base', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthBaseH * 0.5, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Stepped brass upper molding frame
        const moldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.014 * S, L.plinthD * 0.94, 0.005 * S, 2, 2.3));
        const moldingMesh = makeMesh('plinth_brass_molding', moldingGeo, matMetal);
        moldingMesh.position.set(0, L.plinthBaseH + 0.004 * S, 0);
        standGroup.add(moldingMesh);
        moldingGeo.dispose();

        // 4 chunky brass corner clasp feet
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.2));
        for (const [fxTag, fx] of [['l', 1], ['r', -1]]) {
            for (const [fzTag, fz] of [['f', 1], ['b', -1]]) {
                const foot = makeMesh(`plinth_corner_clasp_${fxTag}${fzTag}`, footGeo, matMetal);
                foot.position.set(fx * (L.plinthW * 0.45), 0.011 * S, fz * (L.plinthD * 0.45));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Recessed velvet cushion bed + twin plump side bolsters cradling the ring shank
        const bedGeo = makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.84, 0.010 * S, 2, 2.5);
        const bedMesh = markNamedPart(makeMesh('cushion_velvet_bed', bedGeo, matVelvet));
        bedMesh.position.set(0, L.plinthBaseH + 0.012 * S, 0);
        standGroup.add(bedMesh);
        bedGeo.dispose();

        const bolsterW = L.plinthW * 0.34;
        const bolsterGeo = makeRoundedBox(bolsterW, 0.044 * S, L.plinthD * 0.78, 0.018 * S, 2, 2.5);
        for (const [bTag, sgn] of [['l', 1], ['r', -1]]) {
            const bolster = markNamedPart(makeMesh(`cushion_velvet_bolster_${bTag}`, bolsterGeo, matVelvet));
            bolster.position.set(sgn * (L.bandWBot * 0.56 + bolsterW * 0.50), L.plinthBaseH + 0.024 * S, 0);
            standGroup.add(bolster);
        }
        bolsterGeo.dispose();

        // Front brass nameplate with 512px royal crest decal
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matMetal));
        plaqueMesh.position.set(0, L.plinthBaseH * 0.50, L.plinthD * 0.50 + 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.136 * S, 0.028 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045
        });

        // Twin rear brass case hinges for back_34 visual richness
        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.2));
        for (const [hTag, sgn] of [['l', 1], ['r', -1]]) {
            const hinge = makeMesh(`plinth_rear_hinge_${hTag}`, hingeGeo, matMetal);
            hinge.position.set(sgn * L.plinthW * 0.28, L.plinthBaseH * 0.54, -L.plinthD * 0.50 - 0.001 * S);
            standGroup.add(hinge);
        }
        hingeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sapphire_ring', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
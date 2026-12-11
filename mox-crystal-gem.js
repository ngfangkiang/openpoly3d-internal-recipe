// Asset: mox_crystal_gem | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Mox Crystal Gem — Faceted mana jewel relic with sculpted filigree prongs, obsidian plinth, and orbiting runic halo.
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mox_crystal_gem',
    name: 'Mox Crystal Gem',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'mana_source'],
    sceneTags: ['gem', 'crystal', 'mox', 'mana', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        moxAspect: { type: 'select', group: 'style', default: 'sapphire', options: ['sapphire', 'ruby', 'emerald', 'pearl', 'jet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.05 },
        prongCount: { type: 'select', group: 'structure', default: '4', options: ['4', '6'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mox Sapphire',
            values: { moxAspect: 'sapphire', accentColor: '', crystalHeight: 1.0, prongCount: '4', hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mox Emerald',
            values: { moxAspect: 'emerald', accentColor: '', crystalHeight: 0.80, prongCount: '4', hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Mox Ruby',
            values: { moxAspect: 'ruby', accentColor: '', crystalHeight: 1.25, prongCount: '6', hasOrbitRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Mox Jet',
            values: { moxAspect: 'jet', accentColor: '#A371F7', crystalHeight: 1.05, prongCount: '6', hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Mox Pearl',
            values: { moxAspect: 'pearl', accentColor: '', crystalHeight: 1.15, prongCount: '6', hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_mana_chalice', 'runic_spell_tome', 'obsidian_phylactery_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const moxAspect = pick(options.moxAspect, ['sapphire', 'ruby', 'emerald', 'pearl', 'jet'], 'sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.80, 1.30, 1.0);
    const prongCount = pick(String(options.prongCount ?? '4'), ['4', '6'], '4');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ moxAspect, accentColor, crystalHeight, prongCount, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'legendary'
    });

    const PALETTES = {
        sapphire: { gem: '#2F81F7', core: '#00E5FF', gold: '#D4A24C', metal: '#5C697A', stone: '#3A414A', velvet: '#1F3B6E' },
        ruby: { gem: '#D93848', core: '#FF5A4E', gold: '#E0AE4A', metal: '#5A4A48', stone: '#463A3C', velvet: '#6B1D2B' },
        emerald: { gem: '#2FA866', core: '#4BFF9E', gold: '#CFA14B', metal: '#4B6356', stone: '#3B4740', velvet: '#1D5237' },
        pearl: { gem: '#EEF5FB', core: '#FFE7A3', gold: '#E2BA64', metal: '#8C97A6', stone: '#68707C', velvet: '#4A5568' },
        jet: { gem: '#3B3448', core: '#A371F7', gold: '#B89554', metal: '#363240', stone: '#26242E', velvet: '#2E1F47' }
    };
    const pal = PALETTES[moxAspect] || PALETTES.sapphire;
    const gemHex = resolveHex(accentColor, pal.gem);
    const coreHex = resolveHex(accentColor, pal.core);

    const prongN = prongCount === '6' ? 6 : 4;
    const gemH = 0.255 * S * crystalHeight;
    const plinthH = 0.068 * S;
    const cupY = plinthH - 0.004 * S;
    const cupH = 0.056 * S;
    const rGem = 0.088 * S;
    const gemBotY = cupY + cupH * 0.42;
    const gemCenterY = gemBotY + gemH * 0.48;

    const L = strictLayout({
        S,
        crystalHeight,
        prongN,
        hasOrbitRing,
        rBase: 0.122 * S,
        plinthH,
        cupY,
        cupH,
        rCup: 0.082 * S,
        rGem,
        gemH,
        gemBotY,
        gemCenterY,
        rOrbit: Math.max(0.168 * S, rGem + 0.062 * S),
        rMedallion: 0.024 * S
    });

    const matStone = makeMat('mat_mox_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.80,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_mox_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_mox_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRuneMetal = makeMat('mat_mox_rune_metal', 'secondary_trim', {
        color: pal.metal,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGemOuter = makeMat('mat_mox_gem_outer', 'glass_clear', {
        color: gemHex,
        roughness: 0.08,
        metalness: 0.16,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGemCore = makeMat('mat_mox_gem_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerMaterialEffect(matGemCore, {
        pulseHz: 0.85,
        pulseAmpRange: [0.85, 1.15]
    });

    const matCrestDecal = makeCanvasDecal('mat_mox_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2230';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.40, cy);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.40, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.30,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.moxAspect] || PALETTES.sapphire;
        const gHex = rHex(applied.accentColor, p.gem);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_mox_stone) matByName.mat_mox_stone.color.set(p.stone);
        if (matByName.mat_mox_velvet) matByName.mat_mox_velvet.color.set(p.velvet);
        if (matByName.mat_mox_gold) matByName.mat_mox_gold.color.set(p.gold);
        if (matByName.mat_mox_rune_metal) matByName.mat_mox_rune_metal.color.set(p.metal);
        if (matByName.mat_mox_gem_outer) matByName.mat_mox_gem_outer.color.set(gHex);
        if (matByName.mat_mox_gem_core) {
            matByName.mat_mox_gem_core.color.set(cHex);
            setDayEmissive(matByName.mat_mox_gem_core, cHex, 0.38);
            setNightEmissive(matByName.mat_mox_gem_core, cHex, 1.45);
        }
        if (matByName.mat_mox_crest_decal) {
            setDayEmissive(matByName.mat_mox_crest_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_mox_crest_decal, cHex, 0.85);
        }
    });

    // Helper: evaluate outer crystal radius at world Y (strictly covers pavilion -> girdle -> crown)
    const evalCrystalOuterR = (y) => {
        const u = clamp((y - L.gemBotY) / L.gemH, 0, 1, 0.5);
        if (u < 0.38) return L.rGem * (0.14 + 0.86 * (u / 0.38));
        if (u < 0.52) return L.rGem;
        return L.rGem * (1.0 - 0.82 * ((u - 0.52) / 0.48));
    };

    // 1. Primary Plinth & Sculpted Relic Base
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 1.02, L.plinthH * 0.24],
        [L.rBase * 0.90, L.plinthH * 0.38],
        [L.rBase * 0.84, L.plinthH * 0.82],
        [L.rBase * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('mox_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.70, L.plinthH * 0.78],
        [L.rBase * 0.88, L.plinthH * 0.82],
        [L.rBase * 0.86, L.plinthH + 0.008 * S],
        [L.rBase * 0.68, L.plinthH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('mox_base_trim_ring', baseTrimGeo, matGold));
    baseTrimGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.048 * S, 0.008 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`mox_plinth_foot_${i + 1}`, footGeo, matGold);
        foot.position.set(Math.cos(ang) * L.rBase * 0.86, 0.017 * S, Math.sin(ang) * L.rBase * 0.86);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Front & Back Plinth Medallions (4-View Detail)
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rMedallion, -0.008 * S],
        [L.rMedallion * 1.05, 0.004 * S],
        [L.rMedallion * 0.86, 0.011 * S],
        [0, 0.011 * S]
    ], 14));
    const frontMed = makeMesh('mox_front_medallion', medGeo, matGold);
    frontMed.rotation.x = Math.PI * 0.5;
    frontMed.position.set(0, L.plinthH * 0.56, L.rBase * 0.84);
    animGroup.add(frontMed);

    const backMed = makeMesh('mox_back_medallion', medGeo, matGold);
    backMed.rotation.x = -Math.PI * 0.5;
    backMed.position.set(0, L.plinthH * 0.56, -L.rBase * 0.84);
    animGroup.add(backMed);
    medGeo.dispose();

    mountSurfaceDecal('mox_front_crest_decal', frontMed, matCrestDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const backStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const backStud = makeMesh('mox_back_medallion_gem', backStudGeo, matGemCore, false);
    backStud.position.set(0, L.plinthH * 0.56, -L.rBase * 0.84 - 0.011 * S);
    animGroup.add(backStud);
    backStudGeo.dispose();

    // 2. Bezel Calyx Cup, Velvet Cushion & Sculpted Filigree Prongs
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupY],
        [L.rCup * 0.72, L.cupY],
        [L.rCup * 0.92, L.cupY + L.cupH * 0.42],
        [L.rCup * 1.08, L.cupY + L.cupH],
        [L.rCup * 0.84, L.cupY + L.cupH],
        [L.rCup * 0.64, L.cupY + L.cupH * 0.36],
        [0, L.cupY + L.cupH * 0.30]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('mox_bezel_cup', cupGeo, matGold)));
    cupGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.cupY + L.cupH * 0.28],
        [L.rCup * 0.78, L.cupY + L.cupH * 0.42],
        [L.rCup * 0.80, L.cupY + L.cupH * 0.86],
        [L.rCup * 0.45, L.cupY + L.cupH * 0.96],
        [0, L.cupY + L.cupH * 0.92]
    ], 14);
    animGroup.add(makeMesh('mox_velvet_cushion', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const prongTopY = L.gemBotY + L.gemH * 0.60;
    const tipBeadGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));

    for (let i = 0; i < L.prongN; i++) {
        const ang = (i / L.prongN) * Math.PI * 2 + Math.PI / L.prongN;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = L.cupY + L.cupH * 0.55 + t * (prongTopY - (L.cupY + L.cupH * 0.55));
            const rSurface = Math.max(L.rCup * 0.96, evalCrystalOuterR(y));
            const rProng = rSurface + (0.011 - 0.003 * t) * S;
            pts.push([c * rProng, y, s * rProng]);
        }
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.011 * S, 0.0085 * S, 0.0065 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`mox_bezel_prong_${i + 1}`, prongGeo, matGold));
        prongGeo.dispose();

        const tipPt = pts[pts.length - 1];
        const tipBead = makeMesh(`mox_prong_clasp_${i + 1}`, tipBeadGeo, matGold);
        tipBead.position.set(tipPt[0], tipPt[1] + 0.004 * S, tipPt[2]);
        animGroup.add(tipBead);

        const midAng = ang + Math.PI / L.prongN;
        const sideGem = makeMesh(`mox_collar_gem_${i + 1}`, sideGemGeo, matGemCore, false);
        sideGem.position.set(
            Math.cos(midAng) * (L.rCup * 1.05),
            L.cupY + L.cupH * 0.78,
            Math.sin(midAng) * (L.rCup * 1.05)
        );
        sideGem.rotation.y = -midAng;
        animGroup.add(sideGem);
    }
    tipBeadGeo.dispose();
    sideGemGeo.dispose();

    // 3. Hero Faceted Mox Crystal & Inner Mana Core (`core_pivot`)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.010 * S, bobHz: 0.80 }
    });

    const halfGemH = L.gemH * 0.5;
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfGemH],
        [L.rGem * 0.42, -halfGemH * 0.62],
        [L.rGem, -halfGemH * 0.16],
        [L.rGem, halfGemH * 0.14],
        [L.rGem * 0.68, halfGemH * 0.72],
        [L.rGem * 0.26, halfGemH],
        [0, halfGemH]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('mox_crystal_outer', outerCrystalGeo, matGemOuter, false)));
    outerCrystalGeo.dispose();

    const innerCoreGeo = makeFaceted(makeLatheProfile([
        [0, -halfGemH * 0.64],
        [L.rGem * 0.58, -halfGemH * 0.10],
        [L.rGem * 0.54, halfGemH * 0.16],
        [L.rGem * 0.22, halfGemH * 0.66],
        [0, halfGemH * 0.68]
    ], 6));
    const innerCoreMesh = markNamedPart(makeMesh('mox_crystal_inner_core', innerCoreGeo, matGemCore, false));
    innerCoreMesh.rotation.y = Math.PI / 6;
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    // Asymmetric twin crystal spurs at lower shoulder for sculptural hero silhouette
    const spurSpecs = [
        { name: 'mox_crystal_spur_l', pos: [L.rGem * 0.58, -halfGemH * 0.36, L.rGem * 0.28], rot: [0.22, 0.35, -0.46], h: 0.095 * S, r: 0.028 * S },
        { name: 'mox_crystal_spur_r', pos: [-L.rGem * 0.52, -halfGemH * 0.42, -L.rGem * 0.34], rot: [-0.26, -0.42, 0.52], h: 0.076 * S, r: 0.023 * S }
    ];
    for (const sp of spurSpecs) {
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -sp.h * 0.35],
            [sp.r, 0],
            [sp.r * 0.78, sp.h * 0.55],
            [0, sp.h]
        ], 6)));
        const spMesh = makeMesh(sp.name, spGeo, matGemOuter, false);
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        corePivot.add(spMesh);
        spGeo.dispose();
    }

    // 4. Optional Orbiting Runic Halo Ring (`ring_1_pivot`)
    if (L.hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY + 0.012 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, -0.22] });

        const ringPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0085 * S, 28, 6, {
            closed: true,
            profile: 'd_trim',
            normalHint: [0, 1, 0]
        }));
        const haloMesh = markNamedPart(makeMesh('mox_orbit_halo_ring', haloGeo, matRuneMetal, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S],
            [0.013 * S, 0],
            [0, 0.026 * S]
        ], 6)));
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.011 * S, -0.005 * S],
            [0.018 * S, -0.005 * S],
            [0.018 * S, 0.005 * S],
            [0.011 * S, 0.005 * S]
        ], 10));

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.35;
            const ox = Math.cos(a) * L.rOrbit;
            const oz = Math.sin(a) * L.rOrbit;

            const collar = makeMesh(`mox_orbit_collar_${i + 1}`, collarGeo, matGold, false);
            collar.position.set(ox, 0, oz);
            collar.userData.allowFloat = true;
            ring1Offset.add(collar);

            const shard = makeMesh(`mox_orbit_shard_${i + 1}`, shardGeo, matGemCore, false);
            shard.position.set(ox, 0, oz);
            shard.userData.allowFloat = true;
            ring1Offset.add(shard);
        }
        shardGeo.dispose();
        collarGeo.dispose();
    }

    // 5. Standard Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mox_gem_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
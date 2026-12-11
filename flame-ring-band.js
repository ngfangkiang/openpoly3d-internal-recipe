// Asset: flame_ring_band | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted elemental Flame Ring Band with faceted ruby core, tiered flame crest, and runic display plinth.
export const meta = {
    id: 'flame_ring_band',
    name: 'Flame Ring Band',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_ring', 'elemental_relic'],
    sceneTags: ['ring', 'band', 'flame', 'fire', 'jewelry', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        flameTier: { type: 'select', group: 'structure', default: 'crowned', options: ['ember', 'crowned', 'inferno'] },
        hasRunicPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Flame Band', values: { rarity: 'epic', accentColor: '', bandWidth: 1.0, flameTier: 'crowned', hasRunicPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Signet', values: { rarity: 'rare', accentColor: '', bandWidth: 0.80, flameTier: 'ember', hasRunicPlinth: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Inferno Sovereign Band', values: { rarity: 'legendary', accentColor: '', bandWidth: 1.25, flameTier: 'inferno', hasRunicPlinth: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Forge Glow', values: { rarity: 'epic', accentColor: '#FF6A00', bandWidth: 1.05, flameTier: 'crowned', hasRunicPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Azure Wildfire Ring', values: { rarity: 'legendary', accentColor: '#00E5FF', bandWidth: 1.15, flameTier: 'inferno', hasRunicPlinth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.78, 1.28, 1.0);
    const flameTier = pick(options.flameTier, ['ember', 'crowned', 'inferno'], 'crowned');
    const hasRunicPlinth = options.hasRunicPlinth !== undefined ? Boolean(options.hasRunicPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandWidth, flameTier, hasRunicPlinth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { band: '#B8C4D0', trim: '#3A414A', hardware: '#D4A24C', core: '#FF7A2F', halo: '#FFB347', velvet: '#6B2230', stone: '#464D58' },
        epic: { band: '#D4A24C', trim: '#3B3438', hardware: '#E8BC68', core: '#FF551A', halo: '#FF9E2C', velvet: '#8C2332', stone: '#3E434D' },
        legendary: { band: '#E6B84C', trim: '#2E262A', hardware: '#F4D078', core: '#FF3B1F', halo: '#FFAE33', velvet: '#9E1F34', stone: '#343942' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const haloHex = resolveHex(accentColor, pal.halo);

    const plinthH = hasRunicPlinth ? 0.058 * S : 0;
    const rOuter = 0.162 * S;
    const rInner = 0.114 * S;
    const bandD = 0.088 * bandWidth * S;
    const ringCenterY = hasRunicPlinth ? (plinthH + rOuter - 0.022 * S) : rOuter;
    const bezelY = ringCenterY + rOuter - 0.008 * S;
    const rGem = 0.044 * S * (0.92 + 0.08 * bandWidth);
    const rOrbit = rOuter + 0.082 * S;

    const L = strictLayout({
        S, bandWidth, plinthH, rOuter, rInner, bandD, ringCenterY, bezelY, rGem, rOrbit,
        plinthW: 0.30 * S,
        plinthD: 0.21 * S * Math.max(0.95, bandWidth * 0.92),
        bezelW: 0.112 * S,
        bezelH: 0.046 * S,
        bezelD: bandD * 1.18
    });

    const matBand = makeMat('mat_ring_band', 'primary_surface', {
        color: pal.band, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_ring_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_flame_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_flame_halo', 'glass_clear', {
        color: haloHex, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
        emissive: haloHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.22,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });

    const decalPlaque = makeCanvasDecal('mat_plinth_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8BC68';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.20);
        ctx.quadraticCurveTo(w * 0.64, h * 0.44, w * 0.56, h * 0.78);
        ctx.quadraticCurveTo(w * 0.50, h * 0.64, w * 0.44, h * 0.78);
        ctx.quadraticCurveTo(w * 0.36, h * 0.44, w * 0.50, h * 0.20);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(2, w * 0.016);
        for (const sx of [0.22, 0.78]) {
            ctx.beginPath();
            ctx.moveTo(w * sx, h * 0.30);
            ctx.lineTo(w * (sx + (sx < 0.5 ? 0.08 : -0.08)), h * 0.50);
            ctx.lineTo(w * sx, h * 0.70);
            ctx.stroke();
        }
    }, {
        width: 256, height: 128, roughness: 0.34, metalness: 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_ring_band) matByName.mat_ring_band.color.set(p.band);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_hardware) matByName.mat_ring_hardware.color.set(p.hardware);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_flame_core) {
            matByName.mat_flame_core.color.set(cHex);
            setDayEmissive(matByName.mat_flame_core, cHex, 0.38);
            setNightEmissive(matByName.mat_flame_core, cHex, 1.45);
        }
        if (matByName.mat_flame_halo) {
            matByName.mat_flame_halo.color.set(hHex);
            setDayEmissive(matByName.mat_flame_halo, hHex, 0.22);
            setNightEmissive(matByName.mat_flame_halo, hHex, 0.95);
        }
        if (matByName.mat_plinth_rune_decal) {
            setDayEmissive(matByName.mat_plinth_rune_decal, cHex, 0.15);
            setNightEmissive(matByName.mat_plinth_rune_decal, cHex, 0.85);
        }
    });

    const ringSeg = lodSeg(30, 18);
    const halfD = L.bandD * 0.5;
    const bandProfile = [
        [L.rInner, -halfD * 0.72],
        [L.rInner + 0.008 * S, -halfD * 0.94],
        [L.rOuter - 0.012 * S, -halfD * 0.96],
        [L.rOuter - 0.004 * S, -halfD * 0.52],
        [L.rOuter - 0.011 * S, -halfD * 0.26],
        [L.rOuter - 0.011 * S, halfD * 0.26],
        [L.rOuter - 0.004 * S, halfD * 0.52],
        [L.rOuter - 0.012 * S, halfD * 0.96],
        [L.rInner + 0.008 * S, halfD * 0.94],
        [L.rInner, halfD * 0.72],
        [L.rInner - 0.005 * S, 0],
        [L.rInner, -halfD * 0.72]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, ringSeg));
    const mainBand = markNamedPart(makeMesh('ring_main_band', bandGeo, matBand));
    mainBand.position.set(0, L.ringCenterY, 0);
    mainBand.rotation.x = Math.PI * 0.5;
    animGroup.add(mainBand);
    bandGeo.dispose();

    const grooveGeo = makeLatheProfile([
        [L.rOuter - 0.013 * S, -halfD * 0.22],
        [L.rOuter - 0.001 * S, -halfD * 0.16],
        [L.rOuter + 0.002 * S, 0],
        [L.rOuter - 0.001 * S, halfD * 0.16],
        [L.rOuter - 0.013 * S, halfD * 0.22],
        [L.rOuter - 0.013 * S, -halfD * 0.22]
    ], ringSeg);
    const emberChannel = markNamedPart(makeMesh('ring_ember_channel', grooveGeo, matCore, false));
    emberChannel.position.set(0, L.ringCenterY, 0);
    emberChannel.rotation.x = Math.PI * 0.5;
    animGroup.add(emberChannel);
    grooveGeo.dispose();

    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const zIn = sgn * halfD * 0.64;
        const zOut = sgn * (halfD + 0.007 * S);
        const rimPairs = sgn > 0
            ? [
                [L.rInner + 0.012 * S, zIn],
                [L.rOuter + 0.006 * S, zIn],
                [L.rOuter + 0.004 * S, zOut],
                [L.rInner + 0.016 * S, zOut],
                [L.rInner + 0.012 * S, zIn]
            ]
            : [
                [L.rInner + 0.012 * S, zOut],
                [L.rOuter + 0.004 * S, zOut],
                [L.rOuter + 0.006 * S, zIn],
                [L.rInner + 0.016 * S, zIn],
                [L.rInner + 0.012 * S, zOut]
            ];
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimPairs, ringSeg));
        const rimMesh = markNamedPart(makeMesh(`ring_rim_${sideTag}`, rimGeo, matTrim));
        rimMesh.position.set(0, L.ringCenterY, 0);
        rimMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(rimMesh);
        rimGeo.dispose();
    }

    const linerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.007 * S, -halfD * 0.42],
        [L.rInner + 0.004 * S, -halfD * 0.48],
        [L.rInner + 0.004 * S, halfD * 0.48],
        [L.rInner - 0.007 * S, halfD * 0.42],
        [L.rInner - 0.010 * S, 0],
        [L.rInner - 0.007 * S, -halfD * 0.42]
    ], ringSeg));
    const linerMesh = makeMesh('ring_inner_liner', linerGeo, matHardware);
    linerMesh.position.set(0, L.ringCenterY, 0);
    linerMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(linerMesh);
    linerGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const shPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const ang = (0.14 + u * 0.30) * Math.PI;
            const rad = L.rOuter + (0.004 + 0.012 * Math.sin(u * Math.PI)) * S;
            shPts.push([sgn * Math.cos(ang) * rad, L.ringCenterY + Math.sin(ang) * rad, 0]);
        }
        const shGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            shPts,
            [0.012 * S, 0.019 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.013 * S],
            lodSeg(12, 8), 8,
            { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
        ));
        animGroup.add(markNamedPart(makeMesh(`ring_shoulder_guard_${sideTag}`, shGeo, matTrim)));
        shGeo.dispose();

        for (const [fTag, zSgn] of [['f', 1], ['b', -1]]) {
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const u = k / 5;
                const ang = (0.06 + u * 0.34) * Math.PI;
                const rad = L.rOuter + 0.005 * S;
                ribPts.push([
                    sgn * Math.cos(ang) * rad,
                    L.ringCenterY + Math.sin(ang) * rad,
                    zSgn * (halfD * 0.54 + 0.004 * S)
                ]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`ring_filigree_rib_${sideTag}_${fTag}`, ribGeo, matHardware));
            ribGeo.dispose();
        }
    }

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        if (Math.sin(ang) > 0.72) continue;
        for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
            const stud = makeMesh(`ring_band_rivet_${i + 1}_${zTag}`, studGeo, matHardware);
            const rMid = (L.rInner + L.rOuter) * 0.5 + 0.004 * S;
            stud.position.set(Math.cos(ang) * rMid, L.ringCenterY + Math.sin(ang) * rMid, zSgn * (halfD + 0.007 * S));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const bezelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW, L.bezelH, L.bezelD, 0.010 * S, 2, 2.4, 1.12));
    const bezelBase = markNamedPart(makeMesh('ring_bezel_base', bezelBaseGeo, matTrim));
    bezelBase.position.set(0, L.bezelY + L.bezelH * 0.35, 0);
    animGroup.add(bezelBase);
    bezelBaseGeo.dispose();

    const bezelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGem * 1.18, 0],
        [L.rGem * 1.32, 0.016 * S],
        [L.rGem * 1.24, 0.032 * S],
        [L.rGem * 0.94, 0.032 * S],
        [L.rGem * 0.88, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(14, 10)));
    const bezelCollar = markNamedPart(makeMesh('ring_bezel_collar', bezelCollarGeo, matHardware));
    bezelCollar.position.set(0, L.bezelY + L.bezelH * 0.62, 0);
    animGroup.add(bezelCollar);
    bezelCollarGeo.dispose();

    const gemBaseY = L.bezelY + L.bezelH * 0.78;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rFoot = L.rGem * 1.16;
        const rTip = L.rGem * 0.82;
        const prongPts = [
            [c * rFoot, gemBaseY - 0.014 * S, s * rFoot],
            [c * (rFoot + 0.008 * S), gemBaseY + L.rGem * 0.55, s * (rFoot + 0.008 * S)],
            [c * rTip, gemBaseY + L.rGem * 1.12, s * rTip]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.009 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`ring_gem_prong_${i + 1}`, prongGeo, matHardware));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, gemBaseY + L.rGem * 0.52, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });

    const rawGemGeo = makeLatheProfile([
        [0, -L.rGem * 0.52],
        [L.rGem * 0.96, 0],
        [L.rGem * 0.74, L.rGem * 0.66],
        [L.rGem * 0.34, L.rGem * 0.96],
        [0, L.rGem * 1.06]
    ], 8);
    const facetedGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    corePivot.add(markNamedPart(makeMesh('ring_flame_gem', facetedGemGeo, matCore, false)));
    facetedGemGeo.dispose();

    if (flameTier === 'crowned' || flameTier === 'inferno') {
        const tongueMainPts = [
            [0, L.rGem * 0.55, 0],
            [0.012 * S, L.rGem * 1.35, -0.006 * S],
            [-0.010 * S, L.rGem * 2.18, 0.008 * S],
            [0.008 * S, L.rGem * 2.95, 0]
        ];
        const tongueMainGeo = makeTaperedTube(
            tongueMainPts,
            [L.rGem * 0.42, L.rGem * 0.36, L.rGem * 0.22, 0.003 * S],
            lodSeg(12, 8), 8,
            { profile: 'blade_lock', aspect: 1.25, normalHint: [0, 0, 1] }
        );
        const flameShell = makeVolumetricShellPair('ring_flame_plume_main', tongueMainGeo, matCore, matHalo, {
            coreScale: 0.64, gltfSafeOpaqueCore: true
        });
        markNamedPart(flameShell.coreMesh);
        corePivot.add(flameShell.group);
        tongueMainGeo.dispose();

        for (const [sideTag, sgn, hScale, zCurl] of [['l', 1, 1.0, 0.010], ['r', -1, 0.86, -0.008]]) {
            const sideFlamePts = [
                [sgn * L.rGem * 0.86, gemBaseY - 0.008 * S, 0],
                [sgn * (L.rGem * 1.38), gemBaseY + 0.036 * S * hScale, zCurl * S],
                [sgn * (L.rGem * 1.18), gemBaseY + 0.082 * S * hScale, -zCurl * 0.5 * S],
                [sgn * (L.rGem * 0.72), gemBaseY + 0.128 * S * hScale, 0]
            ];
            const sideFlameGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                sideFlamePts,
                [0.012 * S, 0.014 * S, 0.010 * S, 0.003 * S],
                10, 6,
                { profile: 'blade_lock', aspect: 1.3, normalHint: [0, 0, 1] }
            ));
            animGroup.add(markNamedPart(makeMesh(`ring_flame_wing_${sideTag}`, sideFlameGeo, matBand)));
            sideFlameGeo.dispose();
        }
    }

    if (flameTier === 'inferno') {
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const spurPts = [
                [sgn * (L.rOuter - 0.004 * S), L.ringCenterY + 0.012 * S, 0],
                [sgn * (L.rOuter + 0.034 * S), L.ringCenterY + 0.056 * S, sgn * 0.008 * S],
                [sgn * (L.rOuter + 0.018 * S), L.ringCenterY + 0.118 * S, -sgn * 0.006 * S]
            ];
            const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                spurPts,
                [0.013 * S, 0.011 * S, 0.003 * S],
                10, 6,
                { profile: 'blade_lock', aspect: 1.2, normalHint: [0, 0, 1] }
            ));
            animGroup.add(markNamedPart(makeMesh(`ring_inferno_spur_${sideTag}`, spurGeo, matBand)));
            spurGeo.dispose();
        }

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY + 0.024 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.22, 0, -0.14] });

        const orbitGeo = makeLatheProfile([
            [L.rOrbit, -0.004 * S],
            [L.rOrbit + 0.010 * S, 0],
            [L.rOrbit, 0.004 * S],
            [L.rOrbit - 0.004 * S, 0],
            [L.rOrbit, -0.004 * S]
        ], lodSeg(26, 16));
        const orbitMesh = markNamedPart(makeMesh('ring_ember_orbit', orbitGeo, matHalo, false));
        orbitMesh.userData.allowFloat = true;
        ring1Offset.add(orbitMesh);
        orbitGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const spark = makeMesh(`ring_orbit_ember_${i + 1}`, sparkGeo, matCore, false);
            spark.position.set(Math.cos(a) * (L.rOrbit + 0.004 * S), Math.sin(a * 2) * 0.012 * S, Math.sin(a) * (L.rOrbit + 0.004 * S));
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }
        sparkGeo.dispose();
    }

    if (hasRunicPlinth) {
        const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.68, L.plinthD, 0.012 * S, 2, 2.2, 0.94));
        const plinthBase = markNamedPart(makeMesh('ring_plinth_base', plinthBaseGeo, matStone));
        plinthBase.position.set(0, L.plinthH * 0.34, 0);
        animGroup.add(plinthBase);
        plinthBaseGeo.dispose();

        const plinthDeckGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.plinthW * 0.88, L.plinthH * 0.42, L.plinthD * 0.84,
            0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }
        ));
        const plinthDeck = markNamedPart(makeMesh('ring_plinth_cradle', plinthDeckGeo, matHardware));
        plinthDeck.position.set(0, L.plinthH * 0.78, 0);
        animGroup.add(plinthDeck);
        plinthDeckGeo.dispose();

        const velvetGeo = makeRoundedBox(L.plinthW * 0.74, 0.022 * S, L.plinthD * 0.68, 0.008 * S, 2, 2.4);
        const velvetPad = markNamedPart(makeMesh('ring_plinth_velvet', velvetGeo, matVelvet));
        velvetPad.position.set(0, L.plinthH * 0.78, 0);
        animGroup.add(velvetPad);
        velvetGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const sx = i % 2 === 0 ? 1 : -1;
            const sz = i < 2 ? 1 : -1;
            const foot = makeMesh(`ring_plinth_bracket_${i + 1}`, footGeo, matHardware);
            foot.position.set(sx * (L.plinthW * 0.44), 0.014 * S, sz * (L.plinthD * 0.42));
            animGroup.add(foot);
        }
        footGeo.dispose();

        mountSurfaceDecal('ring_plinth_front_rune', plinthBase, decalPlaque, [L.plinthW * 0.46, L.plinthH * 0.48], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flame_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
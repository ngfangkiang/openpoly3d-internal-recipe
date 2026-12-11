// Asset: arctic_ice_pillar | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted glacial obelisk on a permafrost snow plinth with asymmetric frost ledges, icicles, and a runic crystal core.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arctic_ice_pillar',
    name: 'Arctic Ice Pillar',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_cover', 'night_glow', 'equippable_sockets'],
    sceneTags: ['arctic', 'ice', 'pillar', 'glacier', 'crystal', 'snow', 'tundra', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'polar_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasRunicCoreAndLedges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Spire', values: { colorway: 'glacial_cyan', accentColor: '', pillarHeight: 3.4, shardCount: 4, hasRunicCoreAndLedges: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Frost Outcrop', values: { colorway: 'glacial_cyan', accentColor: '', pillarHeight: 2.6, shardCount: 2, hasRunicCoreAndLedges: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Aurora Monolith', values: { colorway: 'aurora_violet', accentColor: '', pillarHeight: 4.4, shardCount: 6, hasRunicCoreAndLedges: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Lit Obelisk', values: { colorway: 'aurora_violet', accentColor: '#00E5FF', pillarHeight: 3.7, shardCount: 5, hasRunicCoreAndLedges: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Polar Emerald Cluster', values: { colorway: 'polar_emerald', accentColor: '#48FFB8', pillarHeight: 3.1, shardCount: 6, hasRunicCoreAndLedges: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['frozen_tundra_arch', 'arctic_explorer_camp_tent', 'frost_rune_obelisk', 'glacial_ice_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeLoftSurface,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'polar_emerald'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 4.4, 3.4);
    const shardCount = clampInt(options.shardCount, 2, 6, 4);
    const hasRunicCoreAndLedges = options.hasRunicCoreAndLedges !== undefined ? Boolean(options.hasRunicCoreAndLedges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, shardCount, hasRunicCoreAndLedges, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: { iceMain: '#5AB8E6', iceLight: '#A8E4FF', snow: '#EEF5FB', rock: '#4E5B6B', bronze: '#B5945B', glow: '#00E5FF' },
        aurora_violet: { iceMain: '#6E7CE0', iceLight: '#B4C4FF', snow: '#ECEFF9', rock: '#4A4E66', bronze: '#9E85B8', glow: '#80F2FF' },
        polar_emerald: { iceMain: '#3EA8A6', iceLight: '#9AF0E4', snow: '#EBF7F5', rock: '#445C5A', bronze: '#AD9960', glow: '#48FFB8' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthRadius: 1.18 * S,
        plinthH: 0.34 * S,
        snowCapH: 0.24 * S,
        pillarH: pillarHeight * S,
        rPillarBot: 0.62 * S,
        rPillarMid: 0.44 * S,
        rPillarTop: 0.26 * S,
        shardCount,
        hasRunicCoreAndLedges: hasRunicCoreAndLedges ? 1 : 0,
        rMedallion: 0.24 * S
    });

    const matIceMain = makeMat('mat_arctic_ice_main', 'primary_surface', {
        color: pal.iceMain, roughness: 0.24, metalness: 0.08,
        aoMode: 'cool', aoBottom: 0.64, aoTop: 1.06,
        microKind: 'stone', normalScale: 0.35, weathering: roleProfile.weatheringPreset
    });
    const matIceClear = makeMat('mat_arctic_ice_clear', 'glass_clear', {
        color: pal.iceLight, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.04
    });
    const matSnow = makeMat('mat_arctic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.04
    });
    const matRock = makeMat('mat_arctic_permafrost', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        aoMode: 'cool', aoBottom: 0.56, aoTop: 1.0,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_arctic_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        aoMode: 'warm'
    });
    const matGlow = makeMat('mat_arctic_frost_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.32] });

    const runeDecalMat = makeCanvasDecal('mat_arctic_rune_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.1, cx, cy, rOuter);
        grad.addColorStop(0, '#1B384D');
        grad.addColorStop(1, '#0F2233');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.028;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(ang) * rOuter * 0.72;
            const y1 = cy + Math.sin(ang) * rOuter * 0.72;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(x1, y1);
            ctx2d.stroke();
            const bx = cx + Math.cos(ang) * rOuter * 0.44;
            const by = cy + Math.sin(ang) * rOuter * 0.44;
            for (const sgn of [-1, 1]) {
                const ba = ang + sgn * 0.65;
                ctx2d.beginPath();
                ctx2d.moveTo(bx, by);
                ctx2d.lineTo(bx + Math.cos(ba) * rOuter * 0.22, by + Math.sin(ba) * rOuter * 0.22);
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arctic_ice_main) matByName.mat_arctic_ice_main.color.set(p.iceMain);
        if (matByName.mat_arctic_ice_clear) matByName.mat_arctic_ice_clear.color.set(p.iceLight);
        if (matByName.mat_arctic_snow) matByName.mat_arctic_snow.color.set(p.snow);
        if (matByName.mat_arctic_permafrost) matByName.mat_arctic_permafrost.color.set(p.rock);
        if (matByName.mat_arctic_bronze) matByName.mat_arctic_bronze.color.set(p.bronze);
        if (matByName.mat_arctic_frost_glow) {
            matByName.mat_arctic_frost_glow.color.set(g);
            setDayEmissive(matByName.mat_arctic_frost_glow, g, 0.28);
            setNightEmissive(matByName.mat_arctic_frost_glow, g, 1.55);
        }
        if (matByName.mat_arctic_rune_sigil) {
            setDayEmissive(matByName.mat_arctic_rune_sigil, g, 0.22);
            setNightEmissive(matByName.mat_arctic_rune_sigil, g, 1.35);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.plinthRadius * 1.04, 0],
        [L.plinthRadius * 0.98, L.plinthH * 0.45],
        [L.plinthRadius * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 9, [1.06, 1.0, 0.96])), 0.16);
    const plinth = markNamedPart(makeMesh('permafrost_plinth', plinthGeo, matRock));
    animGroup.add(plinth);

    const snowMoundGeo = makeSmoothBlob(L.plinthRadius * 0.86, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.04, scaleY: 0.24, scaleZ: 0.98, seed: 17 });
    const snowMound = markNamedPart(makeMesh('plinth_snow_mound', snowMoundGeo, matSnow));
    snowMound.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(snowMound);

    const rockBaseY = L.plinthH * 0.42;
    const rockAngles = [0.42, 1.88, 3.35, 4.92];
    for (let i = 0; i < rockAngles.length; i++) {
        const ang = rockAngles[i];
        const rDist = L.plinthRadius * (0.72 + (i % 2) * 0.08);
        const rRock = (0.20 + (i % 3) * 0.045) * S;
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 31 + i * 7
        })), 0.14);
        const rock = makeMesh(`permafrost_boulder_${i + 1}`, rGeo, matRock);
        rock.position.set(Math.cos(ang) * rDist, Math.max(rRock * 0.62, rockBaseY), Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }

    const driftPositions = [
        [0.48 * S, L.plinthH + 0.07 * S, 0.58 * S, 0.34 * S, 0.14 * S],
        [-0.56 * S, L.plinthH + 0.06 * S, 0.42 * S, 0.30 * S, 0.13 * S],
        [-0.36 * S, L.plinthH + 0.08 * S, -0.62 * S, 0.38 * S, 0.16 * S]
    ];
    for (let i = 0; i < driftPositions.length; i++) {
        const [dx, dy, dz, rDrift, hDrift] = driftPositions[i];
        const dGeo = makeSmoothBlob(rDrift, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.25, scaleY: hDrift / rDrift, scaleZ: 1.05, seed: 53 + i * 5 });
        const drift = makeMesh(`base_snowdrift_${i + 1}`, dGeo, matSnow);
        drift.position.set(dx, dy, dz);
        drift.rotation.y = i * 1.1;
        animGroup.add(drift);
    }

    const pillarBaseY = L.plinthH - 0.04 * S;
    const hexProfile = [];
    const facetSides = 7;
    for (let i = 0; i < facetSides; i++) {
        const a = (i / facetSides) * Math.PI * 2 + 0.18;
        const radMod = 1.0 + (i % 2 === 0 ? 0.09 : -0.05);
        hexProfile.push([Math.cos(a) * radMod, Math.sin(a) * radMod]);
    }
    const pillarPath = [
        [0, pillarBaseY, 0],
        [0.03 * S, pillarBaseY + L.pillarH * 0.28, 0.02 * S],
        [-0.02 * S, pillarBaseY + L.pillarH * 0.62, -0.02 * S],
        [0.04 * S, pillarBaseY + L.pillarH * 0.88, 0.01 * S],
        [0.06 * S, pillarBaseY + L.pillarH, 0.02 * S]
    ];
    const pillarStations = [
        { t: 0.0, profile: hexProfile, scaleX: L.rPillarBot * 1.05, scaleY: L.rPillarBot * 0.98 },
        { t: 0.24, profile: hexProfile, scaleX: L.rPillarMid * 1.08, scaleY: L.rPillarMid * 1.02, twistDeg: 6 },
        { t: 0.56, profile: hexProfile, scaleX: L.rPillarMid * 0.94, scaleY: L.rPillarMid * 0.90, twistDeg: 14 },
        { t: 0.84, profile: hexProfile, scaleX: L.rPillarTop * 1.12, scaleY: L.rPillarTop * 1.04, twistDeg: 20 },
        { t: 1.0, profile: hexProfile, scaleX: 0.03 * S, scaleY: 0.03 * S, twistDeg: 24 }
    ];
    const mainPillarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(pillarPath, pillarStations, {
        tubularSeg: 12, radialSeg: facetSides, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    })), 0.22);
    const mainPillar = markNamedPart(makeMesh('glacial_main_pillar', mainPillarGeo, matIceMain));
    animGroup.add(mainPillar);

    const crownPeakGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPillarTop * 0.72, 0],
        [L.rPillarTop * 0.54, 0.42 * S],
        [0, 0.74 * S]
    ], 6)), 0.24);
    const crownPeak = markNamedPart(makeMesh('glacial_crown_spire', crownPeakGeo, matIceClear));
    crownPeak.position.set(-0.08 * S, pillarBaseY + L.pillarH * 0.76, -0.05 * S);
    crownPeak.rotation.set(-0.10, 0.4, 0.14);
    animGroup.add(crownPeak);

    const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.24 * S, L.pillarH * 0.34],
        [0.14 * S, L.pillarH * 0.56],
        [0, L.pillarH * 0.64]
    ], 6, [0.92, 1.0, 1.18])), 0.18);
    const rearButtress = markNamedPart(makeMesh('rear_glacial_buttress', buttressGeo, matIceMain));
    rearButtress.position.set(-0.14 * S, pillarBaseY - 0.02 * S, -L.rPillarBot * 0.74);
    rearButtress.rotation.set(0.18, 0.25, 0.08);
    animGroup.add(rearButtress);

    const coreVeinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.09 * S, 0.08 * S],
        [0.14 * S, L.pillarH * 0.36],
        [0.08 * S, L.pillarH * 0.66],
        [0, L.pillarH * 0.78]
    ], 5)), 0.12);
    const coreVein = markNamedPart(makeMesh('frost_core_crystal', coreVeinGeo, matGlow, false));
    coreVein.position.set(0.18 * S, pillarBaseY + L.pillarH * 0.12, 0.24 * S);
    coreVein.rotation.set(0.06, 0.3, -0.08);
    animGroup.add(coreVein);

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.35;
        const rOrb = L.rPillarBot * 0.96 + (i % 2) * 0.08 * S;
        const shardH = (0.78 + ((i * 37) % 10) * 0.075) * S;
        const rShard = (0.15 + (i % 3) * 0.032) * S;
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rShard, 0],
            [rShard * 0.78, shardH * 0.68],
            [0, shardH]
        ], 5)), 0.20);
        const sMat = i % 2 === 0 ? matIceClear : matIceMain;
        const shard = makeMesh(`flanking_ice_shard_${i + 1}`, sGeo, sMat);
        shard.position.set(Math.cos(ang) * rOrb, pillarBaseY - 0.02 * S, Math.sin(ang) * rOrb);
        const lean = 0.22 + (i % 3) * 0.06;
        shard.rotation.set(Math.sin(ang) * lean, ang, -Math.cos(ang) * lean);
        animGroup.add(shard);
    }

    if (hasRunicCoreAndLedges) {
        const ledgeDefs = [
            { y: pillarBaseY + L.pillarH * 0.44, ang: 0.65, w: 0.56 * S, d: 0.44 * S, icicles: 3 },
            { y: pillarBaseY + L.pillarH * 0.66, ang: 3.65, w: 0.46 * S, d: 0.38 * S, icicles: 2 }
        ];
        const icicleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.34 * S],
            [0.048 * S, -0.06 * S],
            [0.056 * S, 0],
            [0, 0]
        ], 5)), 0.16);
        for (let li = 0; li < ledgeDefs.length; li++) {
            const ld = ledgeDefs[li];
            const dist = L.rPillarMid * 0.86;
            const lx = Math.cos(ld.ang) * dist;
            const lz = Math.sin(ld.ang) * dist;
            const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(ld.w * 0.52, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.36, scaleZ: ld.d / ld.w, seed: 81 + li * 11
            })), 0.18);
            const ledge = markNamedPart(makeMesh(`frost_ice_ledge_${li + 1}`, ledgeGeo, matIceMain));
            ledge.position.set(lx, ld.y, lz);
            ledge.rotation.y = -ld.ang;
            animGroup.add(ledge);

            const capGeo = makeSmoothBlob(ld.w * 0.44, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.12, scaleY: 0.24, scaleZ: (ld.d / ld.w) * 0.94, seed: 97 + li * 9 });
            const cap = makeMesh(`ledge_snow_cap_${li + 1}`, capGeo, matSnow);
            cap.position.set(lx, ld.y + 0.10 * S, lz);
            cap.rotation.y = -ld.ang;
            animGroup.add(cap);

            for (let k = 0; k < ld.icicles; k++) {
                const frac = ld.icicles === 1 ? 0 : (k / (ld.icicles - 1) - 0.5);
                const ix = lx + Math.cos(ld.ang) * (0.14 * S) - Math.sin(ld.ang) * frac * ld.w * 0.56;
                const iz = lz + Math.sin(ld.ang) * (0.14 * S) + Math.cos(ld.ang) * frac * ld.w * 0.56;
                const ic = makeMesh(`hanging_icicle_${li + 1}_${k + 1}`, icicleGeo, matIceClear);
                ic.position.set(ix, ld.y - 0.05 * S, iz);
                const sScale = 0.75 + (k % 2) * 0.35;
                ic.scale.set(sScale, sScale, sScale);
                animGroup.add(ic);
            }
        }
        icicleGeo.dispose();

        const bandY = pillarBaseY + L.pillarH * 0.28;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.055 * S],
            [L.rPillarMid * 1.16, -0.055 * S],
            [L.rPillarMid * 1.20, 0],
            [L.rPillarMid * 1.16, 0.055 * S],
            [0, 0.055 * S]
        ], 10), 0.18);
        const runeBand = markNamedPart(makeMesh('frost_bronze_collar', bandGeo, matBronze));
        runeBand.position.set(0.02 * S, bandY, 0.01 * S);
        animGroup.add(runeBand);

        const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rMedallion, 0],
            [L.rMedallion * 0.94, 0.065 * S],
            [0, 0.065 * S]
        ], 16), 0.18);
        const medallion = markNamedPart(makeMesh('frost_rune_medallion', medallionGeo, matBronze));
        medallion.position.set(0.02 * S, bandY, L.rPillarMid * 1.14);
        medallion.rotation.x = Math.PI * 0.5;
        animGroup.add(medallion);

        mountSurfaceDecal('frost_rune_decal', medallion, runeDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.22 * S, 0.11 * S, 0.02 * S, 1, 2.4)), 0.14);
        for (const [ni, nx, ny, nz] of [
            [1, -L.rPillarMid * 1.06, bandY + 0.02 * S, 0.08 * S],
            [2, L.rPillarMid * 1.06, bandY + 0.02 * S, -0.08 * S]
        ]) {
            const node = makeMesh(`frost_glow_node_${ni}`, nodeGeo, matGlow, false);
            node.position.set(nx, ny, nz);
            node.rotation.set(0.12, ni * 0.8, (ni === 1 ? 1 : -1) * 0.18);
            animGroup.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthRadius * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0.06 * S, pillarBaseY + L.pillarH + 0.02 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0.18 * S, pillarBaseY + L.pillarH * 0.45, 0.28 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_ice_pillar_base', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.6, 0], halfExtents: [L.plinthRadius * 0.98, L.plinthH * 0.62, L.plinthRadius * 0.94],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_ice_pillar_shaft', type: 'capsule', parentNode: animGroup,
        center: [0.02 * S, pillarBaseY + L.pillarH * 0.5, 0],
        radius: L.rPillarBot * 0.92, height: L.pillarH, axis: 'y', layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
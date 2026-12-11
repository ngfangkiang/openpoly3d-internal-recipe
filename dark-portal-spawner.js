// Asset: dark_portal_spawner | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Stepped obsidian summoning dais, beveled gothic portal arch, dual counter-rotating arcane rings, and levitating void core.

export const meta = {
    id: 'dark_portal_spawner',
    name: 'Dark Portal Spawner',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['spawner_gate', 'rotary_vfx_rings', 'night_emissive_runes', 'equippable_sockets'],
    sceneTags: ['portal', 'spawner', 'dark_fantasy', 'arcane', 'tower_defense', 'obsidian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_amethyst', options: ['void_amethyst', 'abyssal_ember', 'necrotic_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasObeliskBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Amethyst Gate', values: { colorway: 'void_amethyst', accentColor: '', portalHeight: 4.4, hasObeliskBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lesser Rift Arch', values: { colorway: 'void_amethyst', accentColor: '', portalHeight: 3.6, hasObeliskBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Citadel Gate', values: { colorway: 'abyssal_ember', accentColor: '', portalHeight: 5.2, hasObeliskBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Necro Rift', values: { colorway: 'necrotic_jade', accentColor: '#39FF88', portalHeight: 4.8, hasObeliskBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Monolith Gate', values: { colorway: 'abyssal_ember', accentColor: '#FF5A2C', portalHeight: 4.0, hasObeliskBraziers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_arrow_tower', 'void_crystal_pylon', 'dungeon_summoning_altar', 'arcane_rift_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSubdividedSheet, makeErodedVortexGeo, makeVolumetricShellPair,
        makeVfxAlphaGradient, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, attachCenteredSpinMesh, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'abyssal_ember', 'necrotic_jade'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalHeight = clamp(options.portalHeight, 3.6, 5.2, 4.4);
    const hasObeliskBraziers = options.hasObeliskBraziers !== undefined ? Boolean(options.hasObeliskBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalHeight, hasObeliskBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        void_amethyst: {
            obsidian: '#2B2F3A', stone: '#4B5260', iron: '#343A46', brass: '#C49548',
            cloth: '#582B6B', glow: '#B44CFF', halo: '#6E2CE8',
            ramp: ['#1A0633', '#6E2CE8', '#B44CFF', '#F3D4FF']
        },
        abyssal_ember: {
            obsidian: '#2D292C', stone: '#52494B', iron: '#3A3538', brass: '#D0963E',
            cloth: '#7A2628', glow: '#FF5A2C', halo: '#D92B1C',
            ramp: ['#2B0704', '#C42B16', '#FF6B2B', '#FFE29A']
        },
        necrotic_jade: {
            obsidian: '#243133', stone: '#465759', iron: '#2E3B3E', brass: '#A99C54',
            cloth: '#225946', glow: '#2CF28A', halo: '#14A362',
            ramp: ['#042116', '#118A54', '#2CF28A', '#D6FFE8']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archSpanW = 2.45 * S;
    const plinthH1 = 0.24 * S;
    const plinthH2 = 0.22 * S;
    const daisTopY = plinthH1 + plinthH2;
    const pillarH = (portalHeight - 1.65) * S;
    const archRiseH = 1.25 * S;
    const rRingOuter = 1.06 * S;
    const rRingInner = 0.82 * S;
    const portalCenterY = daisTopY + pillarH * 0.56;

    const L = strictLayout({
        S,
        plinthW: 4.50 * S,
        plinthD: 3.30 * S,
        plinthH1,
        plinthH2,
        daisW: 3.74 * S,
        daisD: 2.54 * S,
        daisTopY,
        archSpanW,
        pillarHalfX: archSpanW * 0.5,
        pillarW: 0.64 * S,
        pillarD: 0.72 * S,
        pillarH,
        archRiseH,
        archTopY: daisTopY + pillarH + archRiseH,
        portalCenterY,
        rRingOuter,
        rRingInner,
        rCore: 0.22 * S,
        hasObeliskBraziers: hasObeliskBraziers ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matObsidian = makeMat('mat_portal_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_portal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_portal_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_portal_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCrystal = makeMat('mat_portal_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.24,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256, wrap: 'repeat', steps: 6, colorRamp: pal.ramp
    });
    const matVortexCore = makeMat('mat_portal_vortex_core', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    registerMaterialEffect(matVortexCore, {
        scrollUV: [0.16, 0.34], pulseHz: 0.85, pulseAmpRange: [0.88, 1.22]
    });

    const matVortexHalo = makeMat('mat_portal_vortex_halo', 'glass_clear', {
        color: pal.halo, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matSummonDecal = makeCanvasDecal('mat_portal_summon_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = w * 0.012;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.20, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * w * 0.20, y1 = cy + Math.sin(a) * w * 0.20;
            const x2 = cx + Math.cos(a) * w * 0.44, y2 = cy + Math.sin(a) * w * 0.44;
            ctx2d.beginPath(); ctx2d.moveTo(x1, y1); ctx2d.lineTo(x2, y2); ctx2d.stroke();
            const gx = cx + Math.cos(a + Math.PI / 8) * w * 0.40;
            const gy = cy + Math.sin(a + Math.PI / 8) * w * 0.40;
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath(); ctx2d.arc(gx, gy, w * 0.018, 0, Math.PI * 2); ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.014;
        for (let t = 0; t < 2; t++) {
            ctx2d.beginPath();
            for (let k = 0; k <= 3; k++) {
                const a = (k / 3) * Math.PI * 2 + (t === 1 ? Math.PI / 3 : 0);
                const px = cx + Math.cos(a) * w * 0.35, py = cy + Math.sin(a) * w * 0.35;
                if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_portal_keystone_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.12); ctx2d.lineTo(w * 0.84, cy);
        ctx2d.lineTo(cx, h * 0.88); ctx2d.lineTo(w * 0.16, cy); ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.26); ctx2d.lineTo(w * 0.66, cy);
        ctx2d.lineTo(cx, h * 0.74); ctx2d.lineTo(w * 0.34, cy); ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2); ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_obsidian) matByName.mat_portal_obsidian.color.set(p.obsidian);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_iron) matByName.mat_portal_iron.color.set(p.iron);
        if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
        if (matByName.mat_portal_cloth) matByName.mat_portal_cloth.color.set(p.cloth);
        if (matByName.mat_portal_crystal) {
            matByName.mat_portal_crystal.color.set(g);
            setDayEmissive(matByName.mat_portal_crystal, g, 0.28);
            setNightEmissive(matByName.mat_portal_crystal, g, 1.45);
        }
        if (matByName.mat_portal_vortex_core) {
            matByName.mat_portal_vortex_core.color.set(g);
            setDayEmissive(matByName.mat_portal_vortex_core, g, 0.34);
            setNightEmissive(matByName.mat_portal_vortex_core, g, 1.38);
        }
        if (matByName.mat_portal_vortex_halo) {
            matByName.mat_portal_vortex_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_portal_vortex_halo, g, 0.18);
            setNightEmissive(matByName.mat_portal_vortex_halo, g, 0.85);
        }
        if (matByName.mat_portal_summon_decal) {
            setDayEmissive(matByName.mat_portal_summon_decal, g, 0.22);
            setNightEmissive(matByName.mat_portal_summon_decal, g, 1.35);
        }
        if (matByName.mat_portal_keystone_decal) {
            setDayEmissive(matByName.mat_portal_keystone_decal, g, 0.24);
            setNightEmissive(matByName.mat_portal_keystone_decal, g, 1.40);
        }
    });

    // 1. Stepped Ritual Plinth & Summoning Dais
    const plinthBase = markNamedPart(makeMesh(
        'portal_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.08 * S, 2, L.smooth, 0.96)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh(
        'portal_plinth_dais',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.plinthH2 + 0.015 * S, L.daisD, 0.06 * S, 2, L.smooth, 0.95)),
        matObsidian
    ));
    plinthDais.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.0075 * S, 0);
    animGroup.add(plinthDais);

    const stepLower = makeMesh(
        'portal_step_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.5)),
        matStone
    );
    stepLower.position.set(0, 0.08 * S, L.plinthD * 0.5 - 0.22 * S);
    const stepUpper = makeMesh(
        'portal_step_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(1.62 * S, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matObsidian
    );
    stepUpper.position.set(0, L.plinthH1 + 0.07 * S, L.daisD * 0.5 + 0.12 * S);
    animGroup.add(stepLower, stepUpper);

    mountSurfaceDecal('portal_summon_circle', plinthDais, matSummonDecal, [1.85 * S, 1.85 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 2. Twin Monolithic Obsidian Pillars, Binding Bands, Rivets & Rear Flying Buttresses
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.24 * S, 0.36 * S, L.pillarD + 0.24 * S, 0.05 * S, 2, 2.5, 0.92));
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.06 * S, 2, L.smooth, 0.88));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.22 * S, 0.28 * S, L.pillarD + 0.22 * S, 0.05 * S, 2, 2.4, 1.08));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.10 * S, 0.14 * S, L.pillarD + 0.10 * S, 0.03 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarHalfX;

        const shoe = makeMesh(`portal_pillar_shoe_${tag}`, shoeGeo, matStone);
        shoe.position.set(px, L.daisTopY + 0.16 * S, 0);
        animGroup.add(shoe);

        const pillar = markNamedPart(makeMesh(`portal_pillar_${tag}`, pillarGeo, matObsidian));
        pillar.position.set(px, L.daisTopY + L.pillarH * 0.5 - 0.02 * S, 0);
        animGroup.add(pillar);

        const cap = makeMesh(`portal_pillar_cap_${tag}`, capGeo, matStone);
        cap.position.set(px, L.daisTopY + L.pillarH + 0.08 * S, 0);
        animGroup.add(cap);

        for (const [bi, frac] of [0.28, 0.72].entries()) {
            const by = L.daisTopY + L.pillarH * frac;
            const band = makeMesh(`portal_pillar_band_${tag}_${bi + 1}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            for (const sz of [-1, 1]) {
                const riv = makeMesh(`portal_band_rivet_${tag}_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
                riv.position.set(px, by, sz * (L.pillarD * 0.5 + 0.055 * S));
                animGroup.add(riv);
            }
        }

        // Rear flying buttresses for strong back_34 depth
        const buttressBase = makeMesh(`portal_buttress_foot_${tag}`, makeRoundedBox(0.38 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.88), matStone);
        buttressBase.position.set(px * 0.96, L.daisTopY + 0.19 * S, -L.daisD * 0.36);
        animGroup.add(buttressBase);
        makeStrutBetween(
            `portal_buttress_strut_${tag}`,
            [px * 0.96, L.daisTopY + 0.34 * S, -L.daisD * 0.36],
            [px, L.daisTopY + L.pillarH * 0.74, -L.pillarD * 0.42],
            [0.11 * S, 0.09 * S],
            matObsidian,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }
    shoeGeo.dispose(); pillarGeo.dispose(); capGeo.dispose(); bandGeo.dispose(); rivetGeo.dispose();

    // 3. Pointed Gothic Arch Voussoirs, Faceted Keystone & Horned Obsidian Finials
    const archStartY = L.daisTopY + L.pillarH + 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archPts = [];
        const segs = 7;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = t * Math.PI * 0.5;
            const ax = sgn * L.pillarHalfX * Math.pow(Math.cos(ang), 0.86);
            const ay = archStartY + Math.sin(ang) * L.archRiseH;
            archPts.push([ax, ay, 0]);
        }
        const archRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            archPts,
            [0.29 * S, 0.28 * S, 0.27 * S, 0.26 * S, 0.25 * S, 0.24 * S, 0.23 * S, 0.22 * S],
            lodSeg(18, 10),
            lodSeg(8, 6),
            { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1] }
        ));
        const archRib = markNamedPart(makeMesh(`portal_arch_rib_${tag}`, archRibGeo, matObsidian));
        animGroup.add(archRib);

        const trimPts = archPts.map(([x, y]) => [x * 0.90, y - 0.06 * S, 0]);
        const trimGeo = makeTaperedTube(trimPts, 0.065 * S, lodSeg(16, 10), 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const trimMesh = makeMesh(`portal_arch_trim_${tag}`, trimGeo, matBrass);
        animGroup.add(trimMesh);

        // Swept obsidian shoulder horns
        const hornPts = [
            [sgn * (L.pillarHalfX + 0.08 * S), archStartY + 0.14 * S, 0],
            [sgn * (L.pillarHalfX + 0.38 * S), archStartY + 0.52 * S, -0.04 * S],
            [sgn * (L.pillarHalfX + 0.24 * S), archStartY + 0.98 * S, -0.06 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, [0.16 * S, 0.11 * S, 0.03 * S], 10, 6)));
        const hornMesh = makeMesh(`portal_arch_horn_${tag}`, hornGeo, matObsidian);
        animGroup.add(hornMesh);
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [-0.36 * S, -0.34 * S], [0.36 * S, -0.34 * S], [0.48 * S, 0.22 * S],
        [0, 0.54 * S], [-0.48 * S, 0.22 * S]
    ], 0.62 * S, 0.05 * S, { cornerRadius: 0.03 * S })));
    const keystone = markNamedPart(makeMesh('portal_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.archTopY + 0.06 * S, 0);
    animGroup.add(keystone);

    mountSurfaceDecal('portal_keystone_crest_f', keystone, matKeystoneDecal, [0.46 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.006, parent: animGroup
    });
    mountSurfaceDecal('portal_keystone_crest_b', keystone, matKeystoneDecal, [0.46 * S, 0.46 * S], {
        face: '-z', surfaceOffset: 0.006, parent: animGroup
    });

    // Rear Arcane Conduit Spine (Back-3/4 Polish)
    const conduitBox = markNamedPart(makeMesh(
        'portal_rear_conduit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.34 * S, 0.04 * S, 2, 2.5)),
        matIron
    ));
    conduitBox.position.set(0, L.daisTopY + 0.34 * S, -L.daisD * 0.36);
    animGroup.add(conduitBox);
    const conduitCore = makeMesh('portal_rear_conduit_core', makeRoundedBox(0.18 * S, 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.5), matCrystal, false);
    conduitCore.position.set(0, L.daisTopY + 0.36 * S, -L.daisD * 0.36 - 0.16 * S);
    animGroup.add(conduitCore);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `portal_rear_cable_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.22 * S, L.daisTopY + 0.58 * S, -L.daisD * 0.36],
            [sgn * L.pillarHalfX, L.daisTopY + L.pillarH * 0.48, -L.pillarD * 0.40],
            0.042 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
        );
    }

    // 4. Hero Asymmetry: Left Ritual War-Banner + Right Cracked Crystal Monolith
    const bannerX = L.pillarHalfX + 0.46 * S;
    const bannerZ = -0.34 * S;
    const mastH = L.pillarH + 0.65 * S;
    makeStrutBetween(
        'portal_banner_mast',
        [bannerX, L.daisTopY, bannerZ],
        [bannerX + 0.08 * S, L.daisTopY + mastH, bannerZ - 0.06 * S],
        [0.045 * S, 0.034 * S],
        matIron,
        { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
    );
    makeStrutBetween(
        'portal_banner_arm',
        [bannerX + 0.06 * S, L.daisTopY + mastH - 0.14 * S, bannerZ - 0.05 * S],
        [bannerX + 0.68 * S, L.daisTopY + mastH - 0.18 * S, bannerZ - 0.05 * S],
        0.026 * S,
        matBrass,
        { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
    );
    const bannerCloth = markNamedPart(makeMesh(
        'portal_banner_cloth',
        makeSubdividedSheet(0.52 * S, 1.38 * S, 0.018 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.10 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        }),
        matCloth
    ));
    bannerCloth.position.set(bannerX + 0.37 * S, L.daisTopY + mastH - 0.20 * S, bannerZ - 0.05 * S);
    bannerCloth.receiveShadow = false;
    animGroup.add(bannerCloth);
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `portal_banner_ring_${dx > 0 ? 'o' : 'i'}`,
            [bannerX + 0.37 * S + dx, L.daisTopY + mastH - 0.16 * S, bannerZ - 0.05 * S],
            [bannerX + 0.37 * S + dx, L.daisTopY + mastH - 0.24 * S, bannerZ - 0.05 * S],
            0.014 * S,
            matIron,
            { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
        );
    }

    // Asymmetric cracked void crystal cluster on right-front dais corner (clamped inside dais)
    const shardClusterX = -(L.pillarHalfX + 0.38 * S);
    const shardClusterZ = 0.62 * S;
    const shardConfigs = [
        [0, 0, 0.13 * S, 0.76 * S, 0.08, -0.18],
        [-0.14 * S, -0.10 * S, 0.09 * S, 0.50 * S, -0.16, 0.24],
        [0.12 * S, 0.08 * S, 0.08 * S, 0.42 * S, 0.22, 0.14]
    ];
    for (const [si, [dx, dz, rad, hVal, rx, rz]] of shardConfigs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rad * 0.92, 0.04 * S], [rad, hVal * 0.68], [0, hVal]
        ], 6)));
        const shard = makeMesh(`portal_asym_crystal_${si + 1}`, sGeo, matCrystal);
        shard.position.set(shardClusterX + dx, L.daisTopY - 0.03 * S, shardClusterZ + dz);
        shard.rotation.set(rx + (rand() - 0.5) * 0.06, rand() * Math.PI, rz + (rand() - 0.5) * 0.06);
        animGroup.add(shard);
    }

    // 5. Rotary Mechanism Rig: Outer Astrolabe Ring, Inner Counter-Rotating Vortex & Floating Core
    const ringOuterPivot = markNamedPart(mountPivotAtLocal(
        'ring_outer_pivot', animGroup, [0, L.portalCenterY, 0],
        { role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z' } }
    ));

    const outerRingGroup = K.makeGroup('outer_ring_assembly');
    const outerPts = [];
    const ringSegs = lodSeg(28, 16);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, 0]);
    }
    const outerRingMesh = makeMesh(
        'portal_outer_ring',
        bakeConvexEdgeHighlight(makeTaperedTube(outerPts, 0.068 * S, ringSegs, 6, { closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1] })),
        matBrass
    );
    outerRingGroup.add(outerRingMesh);

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.12 * S, 0.02 * S, 1, 2.5, 0.72));
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tooth = makeMesh(`portal_ring_tooth_${i + 1}`, toothGeo, i % 2 === 0 ? matIron : matCrystal);
        tooth.position.set(Math.cos(a) * (L.rRingOuter + 0.06 * S), Math.sin(a) * (L.rRingOuter + 0.06 * S), 0);
        tooth.rotation.z = a - Math.PI * 0.5;
        outerRingGroup.add(tooth);
    }
    toothGeo.dispose();
    attachCenteredSpinMesh(ringOuterPivot, outerRingGroup, 'z');

    const ringInnerPivot = markNamedPart(mountPivotAtLocal(
        'ring_inner_pivot', animGroup, [0, L.portalCenterY, 0],
        { role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'z' } }
    ));

    const innerRingGroup = K.makeGroup('inner_ring_assembly');
    const innerPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0]);
    }
    const innerRingMesh = makeMesh(
        'portal_inner_ring',
        makeTaperedTube(innerPts, 0.044 * S, ringSegs, 6, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }),
        matIron
    );
    innerRingGroup.add(innerRingMesh);

    // Swirling arcane portal rift funnel (oriented along Z so front & back both read cleanly)
    const vortexGeo = makeErodedVortexGeo(0.22 * S, L.rRingInner * 0.96, 0.42 * S, {
        radialSeg: lodSeg(24, 14), heightSeg: 8, twistTurns: 1.4, waistPinch: 0.75, vfxFadeEnds: false
    });
    vortexGeo.rotateX(Math.PI * 0.5);
    const vortexPair = makeVolumetricShellPair('portal_vortex_rift', vortexGeo, matVortexCore, matVortexHalo, {
        coreScale: 0.92, gltfSafeOpaqueCore: true
    });
    innerRingGroup.add(vortexPair.group);
    attachCenteredSpinMesh(ringInnerPivot, innerRingGroup, 'z');

    // Levitating Energy Core Crystal (registered as core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot', animGroup, [0, L.portalCenterY, 0],
        {
            role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-0.08 * S, 0.08 * S] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.85 }
        }
    ));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.65], [L.rCore, 0], [0, L.rCore * 1.65]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('portal_void_heart', coreGeo, matCrystal, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    // 6. Optional Flanking Obelisk Braziers, Iron Tether Chains & Levitating Void Shards
    if (hasObeliskBraziers) {
        const brazierX = L.plinthW * 0.5 - 0.44 * S;
        const brazierZ = L.plinthD * 0.5 - 0.48 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.28 * S, 0.14 * S], [0.32 * S, 0.24 * S],
            [0.24 * S, 0.24 * S], [0.18 * S, 0.10 * S], [0, 0.10 * S]
        ], lodSeg(12, 8));
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.14 * S, 0.08 * S], [0.12 * S, 0.22 * S], [0, 0.36 * S]
        ], 6)));
        const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.26 * S], [0.11 * S, 0], [0, 0.32 * S]
        ], 6)));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * brazierX;

            const ped = markNamedPart(makeMesh(
                `portal_brazier_ped_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.78 * S, 0.50 * S, 0.04 * S, 2, 2.5, 0.86)),
                matObsidian
            ));
            ped.position.set(bx, L.plinthH1 + 0.37 * S, brazierZ);
            animGroup.add(ped);

            const bowl = makeMesh(`portal_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(bx, L.plinthH1 + 0.74 * S, brazierZ);
            animGroup.add(bowl);

            const ember = makeMesh(`portal_brazier_ember_${tag}`, emberGeo, matCrystal, false);
            ember.position.set(bx, L.plinthH1 + 0.84 * S, brazierZ);
            animGroup.add(ember);

            makeStrutBetween(
                `portal_brazier_chain_${tag}`,
                [bx, L.plinthH1 + 0.66 * S, brazierZ - 0.18 * S],
                [sgn * L.pillarHalfX, L.daisTopY + L.pillarH * 0.45, L.pillarD * 0.42],
                0.022 * S,
                matIron,
                { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
            );

            const satShard = makeMesh(`portal_float_shard_${tag}`, satGeo, matCrystal, false);
            satShard.position.set(sgn * (L.pillarHalfX + 0.42 * S), L.archTopY - 0.18 * S, 0.06 * S);
            satShard.rotation.set(0.12, sgn * 0.4, -sgn * 0.22);
            satShard.userData.allowFloat = true;
            animGroup.add(satShard);
        }
        bowlGeo.dispose(); emberGeo.dispose(); satGeo.dispose();
    }

    // 7. Standard Sockets & Walk-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.daisD * 0.42], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.archTopY + 0.56 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.portalCenterY, 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });

    addAutoCollider([plinthBase, plinthDais], { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_portal_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.pillarHalfX, L.daisTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55]
    });
    addCollider({
        name: 'col_portal_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.pillarHalfX, L.daisTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55]
    });
    addCollider({
        name: 'col_portal_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.archTopY - 0.15 * S, 0],
        halfExtents: [L.pillarHalfX + 0.35 * S, 0.52 * S, 0.42 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
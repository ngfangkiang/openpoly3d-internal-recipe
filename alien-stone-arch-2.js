// Asset: alien_stone_arch | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'alien_stone_arch',
    name: 'Alien Stone Arch',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'arch', 'monolith', 'ruin', 'stone', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'amethyst_basalt', 'ochre_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasCrystalSpires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Arch', values: { colorway: 'obsidian_cyan', accentColor: '', archSpan: 4.2, hasCrystalSpires: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waygate', values: { colorway: 'obsidian_cyan', accentColor: '', archSpan: 3.4, hasCrystalSpires: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Xeno Portal', values: { colorway: 'amethyst_basalt', accentColor: '', archSpan: 5.0, hasCrystalSpires: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'amethyst_basalt', accentColor: '#00E5FF', archSpan: 4.6, hasCrystalSpires: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ochre Ruin Span', values: { colorway: 'ochre_xeno', accentColor: '#FF9E2C', archSpan: 4.6, hasCrystalSpires: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bioluminescent_alien_tree', 'xeno_crystal_cluster', 'exoplanet_spore_shrine', 'alien_ruin_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'amethyst_basalt', 'ochre_xeno'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.4, 5.0, 4.2);
    const hasCrystalSpires = options.hasCrystalSpires !== undefined ? Boolean(options.hasCrystalSpires) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasCrystalSpires, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#586272', stoneDark: '#3A4250', soil: '#4B5263',
            alloy: '#B89B5E', flora: '#38A39D', crystal: '#3EE8F0', glow: '#00E5FF'
        },
        amethyst_basalt: {
            stone: '#665C7A', stoneDark: '#443B57', soil: '#524964',
            alloy: '#C9A461', flora: '#6B9E78', crystal: '#E856B8', glow: '#FF3B9A'
        },
        ochre_xeno: {
            stone: '#9E7858', stoneDark: '#6E4F3A', soil: '#856247',
            alloy: '#C4A052', flora: '#4DA674', crystal: '#FFAE42', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierHalfX = (archSpan * 0.5) * S;
    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.4) * S,
        plinthH: 0.28 * S,
        plinthD: 3.1 * S,
        terraceH: 0.14 * S,
        pierHalfX,
        pierW: 1.02 * S,
        pierH: 3.15 * S,
        pierD: 1.18 * S,
        archRise: 1.48 * S,
        archThickY: 0.66 * S,
        archDepthZ: 0.94 * S,
        keystoneW: 0.96 * S,
        keystoneH: 1.08 * S,
        keystoneD: 1.08 * S,
        archBaseY: (0.28 + 0.14 + 3.15 - 0.12) * S,
        archApexY: (0.28 + 0.14 + 3.15 - 0.12 + 1.48) * S,
        passageH: (3.15 + 1.48 - 0.55) * S
    });

    const matStone = makeMat('mat_xeno_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_xeno_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.05,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSoil = makeMat('mat_xeno_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone'
    });
    const matAlloy = makeMat('mat_xeno_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlora = makeMat('mat_xeno_flora', 'cloth_accent', {
        color: pal.flora, roughness: 0.68, metalness: 0.03
    });
    const matCrystal = makeMat('mat_xeno_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.58 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.58, nightUseAccent: true
    });
    const matGlow = makeMat('mat_xeno_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    const matGlyphDecal = makeCanvasDecal('mat_xeno_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.stoneDark, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.26, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.5);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.24,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xeno_stone) matByName.mat_xeno_stone.color.set(p.stone);
        if (matByName.mat_xeno_stone_dark) matByName.mat_xeno_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_xeno_soil) matByName.mat_xeno_soil.color.set(p.soil);
        if (matByName.mat_xeno_alloy) matByName.mat_xeno_alloy.color.set(p.alloy);
        if (matByName.mat_xeno_flora) matByName.mat_xeno_flora.color.set(p.flora);
        if (matByName.mat_xeno_crystal) {
            matByName.mat_xeno_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_xeno_crystal, g, 0.14);
            setNightEmissive(matByName.mat_xeno_crystal, g, 0.58);
        }
        if (matByName.mat_xeno_glow) {
            matByName.mat_xeno_glow.color.set(g);
            setDayEmissive(matByName.mat_xeno_glow, g, 0.26);
            setNightEmissive(matByName.mat_xeno_glow, g, 1.55);
        }
        if (matByName.mat_xeno_glyph_decal) {
            setDayEmissive(matByName.mat_xeno_glyph_decal, g, 0.18);
            setNightEmissive(matByName.mat_xeno_glyph_decal, g, 0.85);
        }
    });

    const plinthNodes = [];
    const pierLNodes = [];
    const pierRNodes = [];
    const lintelNodes = [];

    // 1. Stepped Exoplanet Diorama Plinth & Walkway
    const plinth = markNamedPart(makeMesh(
        'arch_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4, 0.96),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthNodes.push(plinth);

    const terrace = markNamedPart(makeMesh(
        'arch_plinth_terrace',
        makeRoundedBox(L.plinthW - 0.36 * S, L.terraceH, L.plinthD - 0.36 * S, 0.06 * S, 2, 2.45, 0.97),
        matStoneDark
    ));
    terrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.015 * S, 0);
    animGroup.add(terrace);
    plinthNodes.push(terrace);

    const deckTopY = L.plinthH + L.terraceH - 0.015 * S;

    const stepSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.08 * S, 0.44 * S, 0.025 * S, 2, 2.45));
    for (const [idx, sz] of [-0.92 * S, -0.32 * S, 0.32 * S, 0.92 * S].entries()) {
        const slab = makeMesh(`walkway_slab_${idx + 1}`, stepSlabGeo, matStone);
        slab.position.set((rand() - 0.5) * 0.08 * S, deckTopY + 0.025 * S, sz);
        slab.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(slab);
        plinthNodes.push(slab);
    }
    stepSlabGeo.dispose();

    // 2. Battered Monolith Piers, Alloy Binding Collars & Eroded Rock Buttresses
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.09 * S, 2, 2.4, 0.84));
    const pierPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.24 * S, 0.36 * S, L.pierD + 0.24 * S, 0.06 * S, 2, 2.45, 0.92));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * 0.98, 0.24 * S, L.pierD * 0.98, 0.05 * S, 2, 2.45));
    const rivetGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.04 * S, 8);

    const buildButtressRock = (sideTag, sgn) => {
        const rawGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.42 * S, 0], r: 0.56 * S },
            { op: 'add', pos: [sgn * 0.34 * S, 0.24 * S, 0.14 * S], r: 0.40 * S },
            { op: 'add', pos: [sgn * 0.22 * S, 0.68 * S, -0.10 * S], r: 0.34 * S },
            { op: 'sub', pos: [sgn * 0.18 * S, 0.54 * S, 0.34 * S], r: 0.22 * S }
        ], { resolution: 18, blend: 0.16 * S, noiseAmp: 0.028 * S, seed: sgn > 0 ? 17 : 31 });
        const facGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo));
        const rock = makeMesh(`pier_buttress_rock_${sideTag}`, facGeo, matStoneDark);
        rock.position.set(sgn * (L.pierHalfX + L.pierW * 0.42), deckTopY + 0.04 * S, -0.06 * S);
        animGroup.add(rock);
        return rock;
    };

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const px = sgn * L.pierHalfX;
        const pCollar = makeMesh(`pier_base_collar_${sideTag}`, pierPlinthGeo, matStoneDark);
        pCollar.position.set(px, deckTopY + 0.16 * S, 0);
        animGroup.add(pCollar);

        const pier = markNamedPart(makeMesh(`arch_pier_${sideTag}`, pierGeo, matStone));
        pier.position.set(px, deckTopY + L.pierH * 0.5 - 0.02 * S, 0);
        pier.rotation.z = -sgn * 0.03;
        animGroup.add(pier);

        const pCap = makeMesh(`pier_capital_${sideTag}`, pierCapGeo, matStoneDark);
        pCap.position.set(px - sgn * 0.04 * S, deckTopY + L.pierH - 0.04 * S, 0);
        animGroup.add(pCap);

        for (const [bi, frac] of [0.30, 0.68].entries()) {
            const bandY = deckTopY + L.pierH * frac;
            const taperAtBand = 1 - 0.16 * frac;
            const bw = L.pierW * taperAtBand + 0.09 * S;
            const bd = L.pierD * taperAtBand + 0.09 * S;
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.14 * S, bd, 0.028 * S, 2, 2.5));
            const band = makeMesh(`pier_alloy_band_${sideTag}_${bi + 1}`, bandGeo, matAlloy);
            band.position.set(px - sgn * (0.03 * L.pierH * frac), bandY, 0);
            band.rotation.z = -sgn * 0.03;
            animGroup.add(band);

            for (const sz of [-1, 1]) {
                const rivet = makeMesh(`pier_rivet_${sideTag}_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matAlloy);
                rivet.position.set(band.position.x, bandY, sz * (bd * 0.5 + 0.012 * S));
                rivet.rotation.x = Math.PI * 0.5;
                animGroup.add(rivet);
            }

            if (bi === 0) {
                const stripGeo = makeRoundedBox(bw * 0.42, 0.045 * S, bd + 0.03 * S, 0.012 * S, 1, 2.5);
                const strip = makeMesh(`pier_glow_slit_${sideTag}`, stripGeo, matGlow, false);
                strip.position.set(band.position.x, bandY + 0.12 * S, 0);
                animGroup.add(strip);
            }
        }

        const buttress = buildButtressRock(sideTag, sgn);
        if (sgn > 0) {
            pierLNodes.push(pCollar, pier, pCap, buttress);
        } else {
            pierRNodes.push(pCollar, pier, pCap, buttress);
        }
    }
    pierGeo.dispose();
    pierPlinthGeo.dispose();
    pierCapGeo.dispose();
    rivetGeo.dispose();

    // 3. Sweeping Monolithic Arch Span (Lofted Catenary-Pointed Alien Vault)
    const archPath = [];
    const archStations = [];
    const spanPts = 12;
    const archSection = [
        [-0.46, -0.34], [0.46, -0.34], [0.52, -0.10],
        [0.44, 0.34], [-0.44, 0.34], [-0.52, -0.10]
    ];
    for (let i = 0; i <= spanPts; i++) {
        const t = i / spanPts;
        const ang = Math.PI * (1 - t);
        const ax = Math.cos(ang) * (L.pierHalfX + 0.04 * S);
        const archSin = Math.sin(ang);
        const pointedLift = Math.pow(archSin, 0.82);
        const ay = L.archBaseY + pointedLift * L.archRise;
        archPath.push([ax, ay, 0]);
        const crownBoost = 1 + 0.18 * Math.sin(t * Math.PI);
        archStations.push({
            t,
            profile: archSection,
            scaleX: L.archDepthZ * (0.96 + 0.08 * archSin),
            scaleY: L.archThickY * crownBoost
        });
    }
    const archLoftGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPath, archStations, {
        tubularSeg: 24, radialSeg: 12,
        normalHint: [0, 0, 1], binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));
    const archSpanMesh = markNamedPart(makeMesh('alien_arch_span', archLoftGeo, matStone));
    animGroup.add(archSpanMesh);
    lintelNodes.push(archSpanMesh);

    // Arch Intrados Alloy Ribs (3 sculpted structural collars gripping the vault)
    for (const [ri, frac] of [0.24, 0.5, 0.76].entries()) {
        const ang = Math.PI * (1 - frac);
        const rx = Math.cos(ang) * L.pierHalfX;
        const ry = L.archBaseY + Math.pow(Math.sin(ang), 0.82) * L.archRise;
        const ribW = ri === 1 ? 0.34 * S : 0.22 * S;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, L.archThickY * 1.16, L.archDepthZ * 1.12, 0.04 * S, 2, 2.5));
        const rib = makeMesh(`arch_alloy_rib_${ri + 1}`, ribGeo, matAlloy);
        rib.position.set(rx, ry, 0);
        rib.rotation.z = (frac - 0.5) * -1.15;
        animGroup.add(rib);
        lintelNodes.push(rib);
    }

    // 4. Sculpted Keystone Crown & Front/Back Recessed Rune Medallions (4-View Detail)
    const keystone = markNamedPart(makeMesh(
        'arch_keystone_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keystoneW, L.keystoneH, L.keystoneD, 0.08 * S, 2, 2.4, 0.88)),
        matStoneDark
    ));
    keystone.position.set(0, L.archApexY + 0.14 * S, 0);
    animGroup.add(keystone);
    lintelNodes.push(keystone);

    const keystoneCap = makeMesh(
        'arch_keystone_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keystoneW * 0.72, 0.24 * S, L.keystoneD * 0.74, 0.05 * S, 2, 2.45, 0.78)),
        matStone
    );
    keystoneCap.position.set(0, L.archApexY + L.keystoneH * 0.5 + 0.22 * S, 0);
    animGroup.add(keystoneCap);
    lintelNodes.push(keystoneCap);

    const medGeo = makeRecessedPanel(0.58 * S, 0.58 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.018 * S);
    for (const [faceTag, sz, rotY] of [['front', 1, 0], ['back', -1, Math.PI]]) {
        const med = markNamedPart(makeMesh(`keystone_rune_bay_${faceTag}`, medGeo, matAlloy));
        med.position.set(0, L.archApexY + 0.14 * S, sz * (L.keystoneD * 0.5 + 0.03 * S));
        med.rotation.y = rotY;
        animGroup.add(med);
        lintelNodes.push(med);
        mountSurfaceDecal(`keystone_glyph_${faceTag}`, med, matGlyphDecal, [0.40 * S, 0.40 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.006 * S, parent: med
        });
    }
    medGeo.dispose();

    // 5. Hero Asymmetry: Left Cantilevered Xeno Beacon & Right Ruin Obelisk + Exoplanet Flora
    const beaconMountX = L.pierHalfX + L.pierW * 0.44;
    const beaconMountY = deckTopY + L.pierH * 0.78;
    const beaconArm = makeStrutBetween(
        'asymmetric_beacon_arm',
        [L.pierHalfX, beaconMountY, 0.06 * S],
        [beaconMountX + 0.46 * S, beaconMountY + 0.26 * S, 0.10 * S],
        [0.085 * S, 0.062 * S],
        matAlloy,
        { parent: animGroup, embed: 0.06 * S }
    );
    const beaconLantern = markNamedPart(makeMesh(
        'asymmetric_xeno_beacon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.05 * S, 2, 2.45, 0.86)),
        matStoneDark
    ));
    beaconLantern.position.set(beaconMountX + 0.46 * S, beaconMountY + 0.02 * S, 0.10 * S);
    animGroup.add(beaconLantern);

    const beaconCore = makeMesh('asymmetric_beacon_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06 }), matGlow, false);
    beaconCore.position.set(beaconMountX + 0.46 * S, beaconMountY + 0.02 * S, 0.10 * S + 0.14 * S);
    animGroup.add(beaconCore);
    pierLNodes.push(beaconArm, beaconLantern);

    const miniObeliskX = -(L.pierHalfX - 0.18 * S);
    const miniObeliskZ = L.pierD * 0.5 + 0.42 * S;
    const miniObelisk = markNamedPart(makeMesh(
        'asymmetric_waystone_obelisk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.96 * S, 0.30 * S, 0.05 * S, 2, 2.45, 0.72)),
        matStone
    ));
    miniObelisk.position.set(miniObeliskX, deckTopY + 0.44 * S, miniObeliskZ);
    miniObelisk.rotation.set(0.05, 0.24, -0.06);
    animGroup.add(miniObelisk);

    const obeliskBand = makeMesh('waystone_glow_band', makeRoundedBox(0.31 * S, 0.07 * S, 0.28 * S, 0.015 * S, 1, 2.5), matGlow, false);
    obeliskBand.position.set(miniObeliskX, deckTopY + 0.62 * S, miniObeliskZ);
    obeliskBand.rotation.set(0.05, 0.24, -0.06);
    animGroup.add(obeliskBand);
    pierRNodes.push(miniObelisk);

    // Alien Bioluminescent Pod Flora (Grounded within Plinth Bounds)
    const podCapGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.25 });
    const floraSpecs = [
        { tag: 'l1', x: L.pierHalfX - 0.22 * S, z: L.pierD * 0.5 + 0.36 * S, h: 0.34 * S, sc: 1.0 },
        { tag: 'l2', x: L.pierHalfX + 0.34 * S, z: L.pierD * 0.5 + 0.24 * S, h: 0.24 * S, sc: 0.74 },
        { tag: 'r1', x: -(L.pierHalfX + 0.26 * S), z: -(L.pierD * 0.5 + 0.28 * S), h: 0.30 * S, sc: 0.88 }
    ];
    for (const f of floraSpecs) {
        const stalkPts = [[f.x, deckTopY - 0.02 * S, f.z], [f.x + 0.03 * S, deckTopY + f.h * 0.55, f.z + 0.02 * S], [f.x, deckTopY + f.h, f.z]];
        const stalk = makeMesh(`xeno_flora_stalk_${f.tag}`, makeTaperedTube(stalkPts, [0.055 * S * f.sc, 0.036 * S * f.sc], 8, 8), matStoneDark);
        const cap = makeMesh(`xeno_flora_cap_${f.tag}`, podCapGeo, matFlora);
        cap.position.set(f.x, deckTopY + f.h + 0.03 * S * f.sc, f.z);
        cap.scale.setScalar(f.sc);
        animGroup.add(stalk, cap);
    }
    podCapGeo.dispose();

    // Rear-Side (-Z) Pylon Stanchions for Back-3/4 Polish
    const rearPylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.72 * S, 0.32 * S, 0.04 * S, 2, 2.45, 0.82));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const rp = makeMesh(`rear_buttress_pylon_${sideTag}`, rearPylonGeo, matStoneDark);
        rp.position.set(sgn * (L.pierHalfX - 0.14 * S), deckTopY + 0.34 * S, -(L.pierD * 0.5 + 0.26 * S));
        rp.rotation.x = 0.12;
        animGroup.add(rp);
        if (sgn > 0) pierLNodes.push(rp); else pierRNodes.push(rp);
    }
    rearPylonGeo.dispose();

    // 6. Structure Toggle: Alien Crystal Spires & Levitating Resonance Core
    if (hasCrystalSpires) {
        const rCrystal = 0.18 * S;
        const crystalProfile = [
            [0, 0],
            [rCrystal * 0.85, 0.04 * S],
            [rCrystal, 0.38 * S],
            [rCrystal * 0.72, 0.86 * S],
            [0, 1.18 * S]
        ];
        const rawCrystalGeo = makeLatheProfile(crystalProfile, 6);
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo));

        const crystalPlacements = [
            { tag: 'l_main', x: L.pierHalfX + L.pierW * 0.58, y: deckTopY + 0.28 * S, z: 0.18 * S, rx: 0.18, rz: -0.34, sc: 1.05 },
            { tag: 'l_sub', x: L.pierHalfX + L.pierW * 0.42, y: deckTopY + 0.22 * S, z: -0.32 * S, rx: -0.22, rz: -0.22, sc: 0.72 },
            { tag: 'r_main', x: -(L.pierHalfX + L.pierW * 0.56), y: deckTopY + 0.28 * S, z: -0.14 * S, rx: -0.16, rz: 0.36, sc: 1.12 },
            { tag: 'r_sub', x: -(L.pierHalfX + L.pierW * 0.38), y: deckTopY + 0.20 * S, z: 0.32 * S, rx: 0.24, rz: 0.24, sc: 0.68 },
            { tag: 'crown_l', x: 0.46 * S, y: L.archApexY + 0.34 * S, z: 0, rx: 0.04, rz: -0.44, sc: 0.64 },
            { tag: 'crown_r', x: -0.46 * S, y: L.archApexY + 0.34 * S, z: 0, rx: -0.04, rz: 0.44, sc: 0.64 }
        ];
        for (const c of crystalPlacements) {
            const shard = markNamedPart(makeMesh(`xeno_crystal_${c.tag}`, crystalGeo, matCrystal));
            shard.position.set(c.x, c.y, c.z);
            shard.rotation.set(c.rx, rand() * Math.PI, c.rz);
            shard.scale.setScalar(c.sc);
            animGroup.add(shard);
        }
        crystalGeo.dispose();

        const rPrism = 0.20 * S;
        const prismProfile = [
            [0, -0.38 * S],
            [rPrism, 0],
            [0, 0.38 * S]
        ];
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(prismProfile, 6)));
        const beaconPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.archApexY - 0.88 * S, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.6 }
        });
        const prismMesh = markNamedPart(makeMesh('xeno_resonance_prism', prismGeo, matGlow, false));
        prismMesh.userData.allowFloat = true;
        beaconPivot.add(prismMesh);

        const haloRingGeo = new THREE.TorusGeometry(0.32 * S, 0.028 * S, 8, 18);
        const haloRing = makeMesh('xeno_resonance_ring', haloRingGeo, matAlloy);
        haloRing.rotation.x = Math.PI * 0.38;
        haloRing.userData.allowFloat = true;
        beaconPivot.add(haloRing);
    }

    // 7. Standard Sockets & Walkable Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archApexY + L.keystoneH * 0.5 + 0.34 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, deckTopY + L.passageH * 0.45, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(plinthNodes, { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pierLNodes, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRNodes, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelNodes, { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
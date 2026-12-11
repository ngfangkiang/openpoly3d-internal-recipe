// Asset: holo_entertainment_dome | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental futuristic holographic entertainment arena dome (16D_world_landmark · static_diorama)

export const meta = {
    id: 'holo_entertainment_dome',
    name: 'Holo Entertainment Dome',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'entertainment_venue'],
    sceneTags: ['landmark', 'dome', 'hologram', 'arena', 'entertainment', 'futuristic', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_titanium', options: ['neo_titanium', 'obsidian_neon', 'pearl_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasHoloRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo Titanium Holo Dome',
            values: { colorway: 'neo_titanium', accentColor: '', domeHeightRatio: 1.0, ribCount: 8, hasHoloRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Civic Pavilion',
            values: { colorway: 'pearl_gold', accentColor: '', domeHeightRatio: 0.85, ribCount: 6, hasHoloRings: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Metro Holo Arena',
            values: { colorway: 'neo_titanium', accentColor: '#00E5FF', domeHeightRatio: 1.2, ribCount: 10, hasHoloRings: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Neon Showtime',
            values: { colorway: 'obsidian_neon', accentColor: '#FF3B6B', domeHeightRatio: 1.05, ribCount: 8, hasHoloRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ribbed Acoustic Hall',
            values: { colorway: 'obsidian_neon', accentColor: '#FF9E2C', domeHeightRatio: 0.95, ribCount: 10, hasHoloRings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['holo_plaza_kiosk', 'cyber_tram_station', 'neon_skybridge_arch', 'hover_shuttle_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_titanium', 'obsidian_neon', 'pearl_gold'], 'neo_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.85, 1.2, 1.0);
    const ribCount = clampInt(options.ribCount, 6, 10, 8);
    const hasHoloRings = options.hasHoloRings !== undefined ? Boolean(options.hasHoloRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeightRatio, ribCount, hasHoloRings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_titanium: { shell: '#DCE4EE', dark: '#2E3542', metal: '#B8C4D0', trim: '#525964', glass: '#8FD3F4', glow: '#00E5FF', glowAlt: '#FF3B6B' },
        obsidian_neon: { shell: '#343C4A', dark: '#1E222B', metal: '#7D8A9B', trim: '#3A414A', glass: '#7BC8F6', glow: '#FF3B6B', glowAlt: '#00E5FF' },
        pearl_gold: { shell: '#EFEAE0', dark: '#3E434D', metal: '#D4A24C', trim: '#6E5A3E', glass: '#A2DCF8', glow: '#FF9E2C', glowAlt: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribCount,
        hasHoloRings: hasHoloRings ? 1 : 0,
        rPlinth: 12.6 * S,
        plinthH: 1.5 * S,
        rConcourse: 10.6 * S,
        concourseH: 3.8 * S,
        rDome: 9.7 * S,
        domeH: 13.0 * S * domeHeightRatio,
        rOculus: 2.35 * S,
        spireH: 8.4 * S * domeHeightRatio,
        rHaloInner: 3.8 * S,
        rHaloOuter: 5.3 * S,
        mastX: 11.4 * S,
        mastZ: -2.2 * S,
        mastH: 21.5 * S * domeHeightRatio
    });

    const concourseTopY = L.plinthH + L.concourseH;
    const domeApexY = concourseTopY + L.domeH;
    const spireTopY = domeApexY + L.spireH;

    const matShell = makeMat('mat_dome_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_dome_stone', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_dome_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_dome_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.14
    });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dome_holo_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_shell) matByName.mat_dome_shell.color.set(p.shell);
        if (matByName.mat_dome_stone) matByName.mat_dome_stone.color.set(p.dark);
        if (matByName.mat_dome_metal) matByName.mat_dome_metal.color.set(p.metal);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_glass) matByName.mat_dome_glass.color.set(p.glass);
        if (matByName.mat_dome_holo_glow) {
            matByName.mat_dome_holo_glow.color.set(g);
            setDayEmissive(matByName.mat_dome_holo_glow, g, 0.42);
            setNightEmissive(matByName.mat_dome_holo_glow, g, 1.75);
        }
    });

    // 1. Stepped Circular Plaza Plinth (watertight lathe with >= 25 mm tier steps)
    const latheSegs = lodSeg(24, 16);
    const plinthPts = [
        [0, 0],
        [L.rPlinth + 0.65 * S, 0],
        [L.rPlinth + 0.65 * S, 0.48 * S],
        [L.rPlinth + 0.15 * S, 0.56 * S],
        [L.rPlinth, 0.58 * S],
        [L.rPlinth, L.plinthH - 0.14 * S],
        [L.rPlinth - 0.22 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, latheSegs));
    const plinth = markNamedPart(makeMesh('dome_plaza_plinth', plinthGeo, matDark));
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Front grand ceremonial stairs (+Z)
    for (let si = 0; si < 3; si++) {
        const stepW = (6.8 - si * 0.55) * S;
        const stepH = 0.46 * S;
        const stepD = (2.1 - si * 0.48) * S;
        const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.06 * S, 1, 2.4);
        const stepMesh = makeMesh(`dome_entry_stair_${si + 1}`, stepGeo, matShell);
        stepMesh.position.set(0, stepH * 0.5 + si * 0.48 * S, L.rPlinth + 0.35 * S - si * 0.28 * S);
        animGroup.add(stepMesh);
        stepGeo.dispose();
    }

    // 2. Concourse Drum & Cornice Ring
    const drumPts = [
        [0, L.plinthH - 0.08 * S],
        [L.rConcourse + 0.18 * S, L.plinthH - 0.08 * S],
        [L.rConcourse + 0.18 * S, L.plinthH + 0.55 * S],
        [L.rConcourse, L.plinthH + 0.68 * S],
        [L.rConcourse - 0.18 * S, concourseTopY - 0.45 * S],
        [L.rConcourse + 0.34 * S, concourseTopY - 0.24 * S],
        [L.rConcourse + 0.34 * S, concourseTopY + 0.12 * S],
        [L.rDome + 0.12 * S, concourseTopY + 0.22 * S],
        [0, concourseTopY + 0.22 * S]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumPts, latheSegs));
    const concourseDrum = markNamedPart(makeMesh('dome_concourse_drum', drumGeo, matShell));
    animGroup.add(concourseDrum);
    drumGeo.dispose();

    // 3. Grand Front Entry Vestibule (+Z) with recessed alcove & cantilevered marquee canopy
    const vestibuleW = 5.4 * S;
    const vestibuleH = 3.4 * S;
    const vestibuleD = 1.65 * S;
    const vestibuleGeo = makeRecessedPanel(vestibuleW, vestibuleH, vestibuleD, 0.42 * S, 0.68 * S, 0.08 * S);
    const entryVestibule = markNamedPart(makeMesh('dome_front_vestibule', vestibuleGeo, matDark));
    entryVestibule.position.set(0, L.plinthH + vestibuleH * 0.5 - 0.04 * S, L.rConcourse + 0.15 * S);
    animGroup.add(entryVestibule);
    vestibuleGeo.dispose();

    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(6.8 * S, 0.52 * S, 2.85 * S, 0.12 * S, 2, 2.5, 0.94));
    const entryCanopy = markNamedPart(makeMesh('dome_entry_marquee', canopyGeo, matMetal));
    entryCanopy.position.set(0, L.plinthH + vestibuleH + 0.28 * S, L.rConcourse + 0.85 * S);
    animGroup.add(entryCanopy);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
        const pCol = makeStrutBetween(
            `dome_entry_pillar_${sx > 0 ? 'l' : 'r'}`,
            [sx * 2.85 * S, L.plinthH, L.rConcourse + 1.65 * S],
            [sx * 2.85 * S, L.plinthH + vestibuleH + 0.20 * S, L.rConcourse + 1.65 * S],
            [0.26 * S, 0.20 * S],
            matMetal,
            { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(pCol);
    }

    // 512px Front Marquee Decal
    const matFrontSign = makeCanvasDecal('mat_dome_marquee_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOLO DOME', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(64, h * 0.76, w - 128, 10);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    mountSurfaceDecal('dome_marquee_sign_front', entryCanopy, matFrontSign, [5.2 * S, 0.42 * S], {
        face: '+z',
        surfaceOffset: 0.025 * S,
        parent: animGroup
    });

    // 4. Rear VIP / Backstage Service Bay (-Z) for back_34 richness
    const rearBayGeo = makeRecessedPanel(4.6 * S, 3.1 * S, 1.35 * S, 0.36 * S, 0.52 * S, 0.08 * S, { face: '-z' });
    const rearBay = markNamedPart(makeMesh('dome_rear_service_bay', rearBayGeo, matDark));
    rearBay.position.set(0, L.plinthH + 1.52 * S, -(L.rConcourse + 0.10 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const hvacGeo = makeRecessedPanel(1.8 * S, 1.45 * S, 0.62 * S, 0.16 * S, 0.24 * S, 0.05 * S, { face: '-z' });
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`dome_rear_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matTrim);
        hvac.position.set(sx * 3.45 * S, L.plinthH + 1.85 * S, -(L.rConcourse - 0.35 * S));
        hvac.rotation.y = sx * 0.32;
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    const rearHeaderGeo = makeRoundedBox(4.8 * S, 0.44 * S, 1.55 * S, 0.08 * S, 1, 2.5);
    const rearHeader = makeMesh('dome_rear_bay_header', rearHeaderGeo, matMetal);
    rearHeader.position.set(0, L.plinthH + 3.22 * S, -(L.rConcourse + 0.18 * S));
    animGroup.add(rearHeader);
    rearHeaderGeo.dispose();

    mountSurfaceDecal('dome_marquee_sign_rear', rearHeader, matFrontSign, [3.6 * S, 0.34 * S], {
        face: '-z',
        surfaceOffset: 0.025 * S,
        parent: animGroup
    });

    // 5. Inner Acoustic Dome Shell + Outer Translucent Glass Dome Canopy
    const domeSteps = 10;
    const innerDomePts = [[0, concourseTopY]];
    const outerGlassPts = [[0, concourseTopY + 0.08 * S]];
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const phi = t * Math.PI * 0.48;
        const rInner = Math.max(L.rOculus * 0.88, (L.rDome - 0.32 * S) * Math.cos(phi));
        const yInner = concourseTopY + (L.domeH - 0.28 * S) * Math.sin(phi);
        innerDomePts.push([rInner, yInner]);

        const rOuter = Math.max(L.rOculus * 0.94, L.rDome * Math.cos(phi));
        const yOuter = concourseTopY + L.domeH * Math.sin(phi);
        outerGlassPts.push([rOuter, yOuter]);
    }
    innerDomePts.push([0, domeApexY - 0.25 * S]);
    outerGlassPts.push([0, domeApexY]);

    const innerDomeGeo = makeLatheProfile(innerDomePts, latheSegs);
    const innerDome = markNamedPart(makeMesh('dome_acoustic_inner_shell', innerDomeGeo, matDark));
    animGroup.add(innerDome);
    innerDomeGeo.dispose();

    const outerGlassGeo = makeLatheProfile(outerGlassPts, latheSegs);
    const outerGlass = markNamedPart(makeMesh('dome_glass_canopy', outerGlassGeo, matGlass, false));
    animGroup.add(outerGlass);
    outerGlassGeo.dispose();

    // 6. Equatorial Cantilevered Holo-Ring & Luminous Accent Band
    const eqY = concourseTopY + 1.35 * S;
    const eqRingGeo = new THREE.TorusGeometry(L.rDome + 0.58 * S, 0.44 * S, 8, latheSegs);
    eqRingGeo.rotateX(Math.PI * 0.5);
    const eqRing = markNamedPart(makeMesh('dome_equatorial_ring', eqRingGeo, matMetal));
    eqRing.position.set(0, eqY, 0);
    animGroup.add(eqRing);
    eqRingGeo.dispose();

    const eqGlowGeo = new THREE.TorusGeometry(L.rDome + 1.04 * S, 0.11 * S, 6, latheSegs);
    eqGlowGeo.rotateX(Math.PI * 0.5);
    const eqGlow = markNamedPart(makeMesh('dome_equatorial_holo_strip', eqGlowGeo, matGlow, false));
    eqGlow.position.set(0, eqY, 0);
    animGroup.add(eqGlow);
    eqGlowGeo.dispose();

    // 7. Radial Exoskeletal Arch Ribs & Perimeter Buttresses (controlled by ribCount)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.95 * S, L.concourseH + 0.45 * S, 1.45 * S, 0.12 * S, 1, 2.5, 0.86));
    const capLampGeo = makeRoundedBox(0.55 * S, 0.26 * S, 0.72 * S, 0.05 * S, 1, 2.4);

    for (let ri = 0; ri < L.ribCount; ri++) {
        const ang = (ri / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);

        const buttress = makeMesh(`dome_buttress_${ri + 1}`, buttressGeo, matTrim);
        buttress.position.set(cx * (L.rConcourse + 0.25 * S), L.plinthH + L.concourseH * 0.5, cz * (L.rConcourse + 0.25 * S));
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const buttressCap = makeMesh(`dome_buttress_cap_${ri + 1}`, capLampGeo, matMetal);
        buttressCap.position.set(cx * (L.rConcourse + 0.48 * S), concourseTopY + 0.34 * S, cz * (L.rConcourse + 0.48 * S));
        buttressCap.rotation.y = ang;
        animGroup.add(buttressCap);

        const ribPts = [];
        const ribRads = [];
        const arcSamples = 8;
        for (let k = 0; k <= arcSamples; k++) {
            const u = k / arcSamples;
            const phi = u * Math.PI * 0.46;
            const rRad = Math.max(L.rOculus * 0.92, (L.rDome + 0.26 * S) * Math.cos(phi));
            const yVal = concourseTopY + (L.domeH + 0.22 * S) * Math.sin(phi);
            ribPts.push([cx * rRad, yVal, cz * rRad]);
            ribRads.push((0.36 - 0.14 * u) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRads, 14, 6, { profile: 'rect', aspect: 1.35 });
        const ribMesh = makeMesh(`dome_arch_rib_${ri + 1}`, ribGeo, matMetal);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }
    buttressGeo.dispose();
    capLampGeo.dispose();

    // 8. Apex Oculus Collar, Projector Lens & Spire Mast
    const oculusPts = [
        [0, domeApexY - 0.45 * S],
        [L.rOculus + 0.55 * S, domeApexY - 0.45 * S],
        [L.rOculus + 0.72 * S, domeApexY + 0.15 * S],
        [L.rOculus + 0.32 * S, domeApexY + 0.78 * S],
        [L.rOculus - 0.25 * S, domeApexY + 0.85 * S],
        [0, domeApexY + 0.65 * S]
    ];
    const oculusGeo = bakeConvexEdgeHighlight(makeLatheProfile(oculusPts, lodSeg(20, 12)));
    const oculusCollar = markNamedPart(makeMesh('dome_apex_oculus', oculusGeo, matMetal));
    animGroup.add(oculusCollar);
    oculusGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rOculus * 0.58, 12, 8);
    lensGeo.scale(1, 0.48, 1);
    const projectorLens = markNamedPart(makeMesh('dome_oculus_projector', lensGeo, matGlow, false));
    projectorLens.position.set(0, domeApexY + 0.78 * S, 0);
    animGroup.add(projectorLens);
    lensGeo.dispose();

    const spirePts = [
        [0, domeApexY + 0.55 * S],
        [0.42 * S, domeApexY + 0.55 * S],
        [0.34 * S, domeApexY + L.spireH * 0.45],
        [0.18 * S, domeApexY + L.spireH * 0.82],
        [0.09 * S, spireTopY],
        [0, spireTopY]
    ];
    const spireGeo = makeLatheProfile(spirePts, 10);
    const apexSpire = markNamedPart(makeMesh('dome_apex_spire', spireGeo, matMetal));
    animGroup.add(apexSpire);
    spireGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.34 * S, 10, 8);
    const aviationBeacon = markNamedPart(makeMesh('dome_aviation_beacon', beaconGeo, matGlow, false));
    aviationBeacon.position.set(0, spireTopY + 0.24 * S, 0);
    animGroup.add(aviationBeacon);
    beaconGeo.dispose();

    // 9. Macro Asymmetric Focal Accent: +X Holo-Broadcast Mast & Sky-Lounge Pod
    const mastBasePts = [
        [0, 0],
        [1.45 * S, 0],
        [1.15 * S, L.plinthH + 2.2 * S],
        [0.68 * S, L.mastH * 0.58],
        [0.38 * S, L.mastH * 0.88],
        [0.16 * S, L.mastH],
        [0, L.mastH]
    ];
    const mastGeo = makeLatheProfile(mastBasePts, 10);
    const broadcastMast = markNamedPart(makeMesh('dome_broadcast_mast', mastGeo, matDark));
    broadcastMast.position.set(L.mastX, 0, L.mastZ);
    animGroup.add(broadcastMast);
    mastGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, 2.2 * S, 3.8 * S, 0.28 * S, 2, 2.5, 0.92));
    const skyPod = markNamedPart(makeMesh('dome_sky_lounge_pod', podGeo, matShell));
    skyPod.position.set(L.mastX - 0.35 * S, concourseTopY + 3.6 * S, L.mastZ);
    animGroup.add(skyPod);
    podGeo.dispose();

    const podWindowGeo = makeRoundedBox(3.52 * S, 0.72 * S, 2.6 * S, 0.12 * S, 1, 2.4);
    const podWindow = makeMesh('dome_sky_lounge_window', podWindowGeo, matGlass, false);
    podWindow.position.set(L.mastX - 0.35 * S, concourseTopY + 3.72 * S, L.mastZ);
    animGroup.add(podWindow);
    podWindowGeo.dispose();

    makeStrutBetween(
        'dome_skybridge_upper',
        [L.rDome * 0.86, concourseTopY + 3.9 * S, L.mastZ],
        [L.mastX - 1.5 * S, concourseTopY + 3.9 * S, L.mastZ],
        [0.32 * S, 0.28 * S],
        matMetal,
        { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'dome_skybridge_lower',
        [L.rConcourse * 0.92, concourseTopY + 0.6 * S, L.mastZ],
        [L.mastX - 0.6 * S, concourseTopY + 2.8 * S, L.mastZ],
        [0.26 * S, 0.24 * S],
        matMetal,
        { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
    );

    const dishFinGeo = makeRoundedBox(1.85 * S, 0.32 * S, 0.62 * S, 0.06 * S, 1, 2.5);
    for (const [di, dy, rotZ] of [[1, L.mastH * 0.76, 0.22], [2, L.mastH * 0.86, -0.18]]) {
        const fin = makeMesh(`dome_broadcast_fin_${di}`, dishFinGeo, matMetal);
        fin.position.set(L.mastX + 0.62 * S, dy, L.mastZ);
        fin.rotation.z = rotZ;
        animGroup.add(fin);
    }
    dishFinGeo.dispose();

    const mastTipGeo = new THREE.SphereGeometry(0.28 * S, 8, 6);
    const mastBeacon = makeMesh('dome_mast_beacon', mastTipGeo, matGlow, false);
    mastBeacon.position.set(L.mastX, L.mastH + 0.18 * S, L.mastZ);
    animGroup.add(mastBeacon);
    mastTipGeo.dispose();

    // 10. Optional Elevated Orbital Holo-Projection Rings & Plaza Floodlights (hasHoloRings)
    if (hasHoloRings) {
        const innerRingGeo = new THREE.TorusGeometry(L.rHaloInner, 0.16 * S, 8, latheSegs);
        innerRingGeo.rotateX(Math.PI * 0.5);
        const holoRingInner = markNamedPart(makeMesh('dome_holo_ring_inner', innerRingGeo, matGlow, false));
        holoRingInner.position.set(0, domeApexY + L.spireH * 0.42, 0);
        holoRingInner.rotation.set(0.18, 0, -0.12);
        holoRingInner.userData.allowFloat = true;
        animGroup.add(holoRingInner);
        innerRingGeo.dispose();

        const outerRingGeo = new THREE.TorusGeometry(L.rHaloOuter, 0.14 * S, 8, latheSegs);
        outerRingGeo.rotateX(Math.PI * 0.5);
        const holoRingOuter = markNamedPart(makeMesh('dome_holo_ring_outer', outerRingGeo, matGlow, false));
        holoRingOuter.position.set(0, domeApexY + L.spireH * 0.58, 0);
        holoRingOuter.rotation.set(-0.16, 0, 0.15);
        holoRingOuter.userData.allowFloat = true;
        animGroup.add(holoRingOuter);
        outerRingGeo.dispose();

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(1.15 * S, 0)));
        const holoCore = markNamedPart(makeMesh('dome_holo_crown_core', coreGeo, matGlow, false));
        holoCore.position.set(0, domeApexY + L.spireH * 0.50, 0);
        holoCore.userData.allowFloat = true;
        animGroup.add(holoCore);
        coreGeo.dispose();

        for (let si = 0; si < 4; si++) {
            const a = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `dome_crown_pylon_${si + 1}`,
                [Math.sin(a) * (L.rOculus + 0.35 * S), domeApexY + 0.55 * S, Math.cos(a) * (L.rOculus + 0.35 * S)],
                [Math.sin(a) * (L.rHaloInner * 0.72), domeApexY + L.spireH * 0.28, Math.cos(a) * (L.rHaloInner * 0.72)],
                [0.18 * S, 0.11 * S],
                matMetal,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }

        const lampBodyGeo = makeRoundedBox(0.68 * S, 1.05 * S, 0.68 * S, 0.08 * S, 1, 2.5);
        const lampLensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fi, fx, fz] of [[1, -0.78, 0.78], [2, 0.78, 0.78], [3, -0.78, -0.78], [4, 0.78, -0.78]]) {
            const post = makeMesh(`dome_plaza_floodlight_${fi}`, lampBodyGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`dome_plaza_flood_lens_${fi}`, lampLensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();
    }

    // Sockets (Building Bounded-Autonomy Protocol: front_entry + roof_mount + hero wall_mount)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rConcourse + 1.85 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.62 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plinthH + vestibuleH + 0.28 * S, L.rConcourse + 2.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical Colliders (3 primitives, layer: architecture)
    addAutoCollider([plinth, concourseDrum], { name: 'col_dome_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([innerDome, outerGlass, oculusCollar], { name: 'col_dome_shell', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([broadcastMast, skyPod], { name: 'col_broadcast_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
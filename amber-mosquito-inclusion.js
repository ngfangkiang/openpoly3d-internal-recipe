// Asset: amber_mosquito_inclusion | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Translucent Baltic amber specimen with trapped prehistoric mosquito, brass gimbal cradle, and optional museum plinth & magnifier arm.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'amber_mosquito_inclusion',
    name: 'Amber Mosquito Inclusion',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_specimen', 'museum_display'],
    sceneTags: ['amber', 'mosquito', 'fossil', 'paleontology', 'science', 'museum', 'specimen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        amberGrade: { type: 'select', group: 'style', default: 'baltic_honey', options: ['baltic_honey', 'dominican_gold', 'cherry_fossil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        amberHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        hasMuseumPedestal: { type: 'boolean', group: 'structure', default: true },
        hasMagnifierArm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Baltic Museum Specimen',
            values: { amberGrade: 'baltic_honey', accentColor: '', amberHeight: 0.78, hasMuseumPedestal: true, hasMagnifierArm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Study Nugget',
            values: { amberGrade: 'dominican_gold', accentColor: '', amberHeight: 0.62, hasMuseumPedestal: false, hasMagnifierArm: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Cherry Fossil',
            values: { amberGrade: 'cherry_fossil', accentColor: '', amberHeight: 0.96, hasMuseumPedestal: true, hasMagnifierArm: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Backlit Lab Display',
            values: { amberGrade: 'baltic_honey', accentColor: '#FF9E2C', amberHeight: 0.8, hasMuseumPedestal: true, hasMagnifierArm: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Gold Plinth',
            values: { amberGrade: 'dominican_gold', accentColor: '#FFB84D', amberHeight: 0.86, hasMuseumPedestal: true, hasMagnifierArm: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['trilobite_slate_fossil', 'brass_compound_microscope', 'dna_double_helix_stand', 'mineral_geode_specimen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const amberGrade = pick(options.amberGrade, ['baltic_honey', 'dominican_gold', 'cherry_fossil'], 'baltic_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const amberHeight = clamp(options.amberHeight, 0.62, 0.96, 0.78);
    const hasMuseumPedestal = options.hasMuseumPedestal !== undefined ? Boolean(options.hasMuseumPedestal) : true;
    const hasMagnifierArm = options.hasMagnifierArm !== undefined ? Boolean(options.hasMagnifierArm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ amberGrade, accentColor, amberHeight, hasMuseumPedestal, hasMagnifierArm, nightMode, scale: S });

    const PALETTES = {
        baltic_honey: { amber: '#F29F24', core: '#FFB833', brass: '#D4A24C', wood: '#6E4726', felt: '#232B27', glow: '#FF9E2C' },
        dominican_gold: { amber: '#F5C138', core: '#FFD966', brass: '#C8A658', wood: '#875933', felt: '#222834', glow: '#FFB84D' },
        cherry_fossil: { amber: '#C8481C', core: '#F06A28', brass: '#C49240', wood: '#4E3122', felt: '#2A1E22', glow: '#FF6B35' }
    };
    const pal = PALETTES[amberGrade] || PALETTES.baltic_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway: amberGrade
    });

    const amberH = amberHeight * S;
    const rAmber = 0.255 * S;
    const plinthH = hasMuseumPedestal ? 0.19 * S : 0.075 * S;
    const cradleBaseY = plinthH + (hasMuseumPedestal ? 0.042 * S : 0.014 * S);
    const amberBaseY = cradleBaseY + 0.052 * S;
    const amberCenterY = amberBaseY + amberH * 0.46;

    const L = strictLayout({
        S,
        amberH,
        rAmber,
        amberZScale: 0.78,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.58 * S,
        cradleBaseY,
        amberBaseY,
        amberCenterY,
        rCradle: rAmber * 0.62,
        rArch: rAmber + 0.078 * S,
        rLens: 0.115 * S,
        topY: amberBaseY + amberH + 0.095 * S
    });

    const matAmberShell = makeMat('mat_amber_shell', 'glass_clear', {
        color: pal.amber, roughness: 0.09, metalness: 0.06,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06
    });
    const matAmberCore = makeMat('mat_amber_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    const matChitin = makeMat('mat_mosquito_chitin', 'organic_skin', {
        color: '#2A1810', roughness: 0.34, metalness: 0.14, microKind: 'scales', aoMode: 'warm'
    });
    const matAbdomen = makeMat('mat_mosquito_abdomen', 'secondary_trim', {
        color: '#5A2B18', roughness: 0.38, metalness: 0.08, aoMode: 'warm'
    });
    const matWing = makeMat('mat_mosquito_wing', 'primary_surface', {
        color: '#D8AE68', roughness: 0.26, metalness: 0.10, side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWalnut = makeMat('mat_walnut_plinth', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLensGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.amberGrade] || PALETTES.baltic_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amber_shell) matByName.mat_amber_shell.color.set(p.amber);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_walnut_plinth) matByName.mat_walnut_plinth.color.set(p.wood);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(p.core);
            setDayEmissive(matByName.mat_amber_core, g, 0.28);
            setNightEmissive(matByName.mat_amber_core, g, 1.38);
        }
    });

    const evalAmberR = (yLocal) => {
        const u = Math.max(0, Math.min(1, yLocal / L.amberH));
        const profile = Math.sin(Math.pow(u, 0.74) * Math.PI);
        return L.rAmber * (0.28 + 0.72 * profile);
    };

    // 1. Pedestal or Compact Cradle Base
    let plinthMesh = null;
    if (hasMuseumPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'specimen_walnut_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matWalnut
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_brass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const upperTrim = makeMesh(
            'plinth_brass_deck_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, 0.028 * S, L.plinthD * 0.86, 0.014 * S, 2, 2.5)),
            matBrass
        );
        upperTrim.position.set(0, L.plinthH + 0.024 * S, 0);
        animGroup.add(upperTrim);

        const feltWell = makeMesh(
            'plinth_felt_well',
            makeRecessedPanel(L.plinthW * 0.74, 0.032 * S, L.plinthD * 0.72, 0.035 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
            matFelt
        );
        feltWell.position.set(0, L.plinthH + 0.036 * S, 0);
        animGroup.add(feltWell);

        const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`plinth_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
                stud.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.038 * S, sz * (L.plinthD * 0.38));
                animGroup.add(stud);
            }
        }
        studGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'specimen_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.105 * S, 0.038 * S, 0.010 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F6E7C8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CULEX CRETACEUS', w * 0.5, h * 0.46, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('BALTIC AMBER · 99 MYA', w * 0.5, h * 0.78, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.076 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh(
            'specimen_rear_plate_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.092 * S, 0.032 * S, 0.008 * S, 2, 2.5)),
            matBrass
        );
        mountOnBounds(rearPlate, plinthMesh, '-z', 0.010 * S, [0, 0, 0], animGroup);

        const matRearDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#161513';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 5;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#E6D6B8';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ARCHIVE #AM-099', w * 0.5, h * 0.42, w - 32);
            for (let i = 0; i < 14; i++) {
                ctx2d.fillStyle = i % 2 === 0 ? '#D4A24C' : '#8C6B32';
                ctx2d.fillRect(36 + i * 13, h * 0.58, (i % 3 === 0 ? 8 : 4), h * 0.24);
            }
        }, { width: 256, height: 160 });
        mountSurfaceDecal('specimen_rear_plate_face', rearPlate, matRearDecal, [0.22 * S, 0.068 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const compactBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCradle * 1.24, 0], [L.rCradle * 1.28, 0.022 * S],
            [L.rCradle * 1.12, L.plinthH * 0.72], [L.rCradle * 0.96, L.plinthH], [0, L.plinthH]
        ], 20));
        const compactBase = markNamedPart(makeMesh('specimen_compact_base', compactBaseGeo, matBrass));
        animGroup.add(compactBase);
        compactBaseGeo.dispose();

        const compactPadGeo = makeLatheProfile([
            [0, L.plinthH], [L.rCradle * 0.88, L.plinthH], [L.rCradle * 0.82, L.plinthH + 0.018 * S], [0, L.plinthH + 0.018 * S]
        ], 18);
        animGroup.add(makeMesh('specimen_compact_felt_pad', compactPadGeo, matFelt));
        compactPadGeo.dispose();
    }

    // 2. Brass Backlight Diffuser Pedestal Cup & Outer Meridian Gimbal Arch
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cradleBaseY - 0.012 * S], [L.rCradle * 0.92, L.cradleBaseY - 0.012 * S],
        [L.rCradle * 1.02, L.cradleBaseY + 0.018 * S], [L.rCradle * 0.86, L.amberBaseY + 0.012 * S],
        [L.rCradle * 0.68, L.amberBaseY + 0.012 * S], [0, L.amberBaseY - 0.004 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('specimen_brass_cradle', cupGeo, matBrass)));
    cupGeo.dispose();

    const diffuserGeo = makeLatheProfile([
        [0, L.amberBaseY - 0.008 * S], [L.rCradle * 0.64, L.amberBaseY - 0.008 * S],
        [L.rCradle * 0.56, L.amberBaseY + 0.010 * S], [0, L.amberBaseY + 0.012 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('specimen_backlight_diffuser', diffuserGeo, matAmberCore, false)));
    diffuserGeo.dispose();

    // Outer meridian arch cradling the rotating amber specimen (strictly outside amber envelope)
    const archPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const ang = -Math.PI * 0.44 + t * Math.PI * 1.18;
        const ax = Math.sin(ang) * L.rArch;
        const ay = L.amberCenterY - Math.cos(ang) * (L.amberH * 0.54 + 0.048 * S);
        archPts.push([ax, Math.max(L.cradleBaseY, ay), 0]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.018 * S, 18, 8, {
        profile: 'strap', widthHint: [0, 0, 1]
    }));
    animGroup.add(markNamedPart(makeMesh('specimen_meridian_arch', archGeo, matBrass)));
    archGeo.dispose();

    const topFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.amberBaseY + L.amberH + 0.016 * S], [0.036 * S, L.amberBaseY + L.amberH + 0.016 * S],
        [0.028 * S, L.amberBaseY + L.amberH + 0.056 * S], [0.014 * S, L.topY], [0, L.topY + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('specimen_top_spindle_cap', topFinialGeo, matBrass));
    topFinialGeo.dispose();

    // 3. Rotating Specimen Core Pivot (Amber Nugget + Brass Claws + Trapped Prehistoric Mosquito)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.amberBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Outer translucent amber teardrop cabochon
    const amberPairs = [[0, 0]];
    for (let i = 1; i <= 12; i++) {
        const y = (i / 13) * L.amberH;
        amberPairs.push([evalAmberR(y), y]);
    }
    amberPairs.push([0, L.amberH]);
    const amberGeo = makeLatheProfile(amberPairs, 22, [1.0, 1.0, L.amberZScale]);
    const amberShell = markNamedPart(makeMesh('amber_outer_shell', amberGeo, matAmberShell, false));
    corePivot.add(amberShell);
    amberGeo.dispose();

    // 4 sculpted brass prong claws hugging the outside of the amber teardrop (zero clipping)
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const clawPts = [];
        for (let k = 0; k <= 5; k++) {
            const y = 0.008 * S + (k / 5) * (L.amberH * 0.28);
            const r = evalAmberR(y) + 0.010 * S;
            clawPts.push([cx * r, y, cz * r * L.amberZScale]);
        }
        const clawGeo = makeTaperedTube(clawPts, [0.012 * S, 0.007 * S], 8, 6, { profile: 'strap' });
        corePivot.add(makeMesh(`amber_cradle_claw_${i + 1}`, clawGeo, matBrass));
        clawGeo.dispose();
    }

    // 4. Prehistoric Mosquito Inclusion (Suspended Inside Amber, High-Contrast Opaque Chitin)
    const mosquitoGroup = new THREE.Group();
    mosquitoGroup.name = 'mosquito_inclusion_group';
    mosquitoGroup.position.set(0, L.amberH * 0.48, 0);
    mosquitoGroup.rotation.set(0.28, 0.22, -0.18);
    corePivot.add(mosquitoGroup);

    const mS = S * 0.92;
    const thoraxGeo = makeSmoothBlob(0.044 * mS, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 0.78, scaleY: 0.92, scaleZ: 1.32, seed: 11 });
    const thorax = markNamedPart(makeMesh('mosquito_thorax', thoraxGeo, matChitin));
    thorax.position.set(0, 0.014 * mS, 0.012 * mS);
    mosquitoGroup.add(thorax);
    thoraxGeo.dispose();

    const headGeo = makeSmoothBlob(0.028 * mS, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.94, scaleZ: 0.96, seed: 23 });
    const head = markNamedPart(makeMesh('mosquito_head', headGeo, matChitin));
    head.position.set(0, 0.022 * mS, 0.072 * mS);
    mosquitoGroup.add(head);
    headGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.015 * mS, 8, 6);
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`mosquito_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matAbdomen);
        eye.position.set(sx * 0.018 * mS, 0.028 * mS, 0.080 * mS);
        mosquitoGroup.add(eye);
    }
    eyeGeo.dispose();

    // Long iconic needle proboscis
    const proboscisGeo = makeTaperedTube([
        [0, 0.016 * mS, 0.088 * mS],
        [0, -0.008 * mS, 0.145 * mS],
        [0, -0.036 * mS, 0.195 * mS]
    ], [0.0055 * mS, 0.0018 * mS], 8, 6);
    mosquitoGroup.add(markNamedPart(makeMesh('mosquito_proboscis', proboscisGeo, matChitin)));
    proboscisGeo.dispose();

    // Twin feathery antennae
    for (const sx of [-1, 1]) {
        const antGeo = makeTaperedTube([
            [sx * 0.010 * mS, 0.032 * mS, 0.088 * mS],
            [sx * 0.038 * mS, 0.068 * mS, 0.128 * mS],
            [sx * 0.068 * mS, 0.086 * mS, 0.150 * mS]
        ], [0.0045 * mS, 0.0016 * mS], 8, 5);
        mosquitoGroup.add(makeMesh(`mosquito_antenna_${sx > 0 ? 'l' : 'r'}`, antGeo, matChitin));
        antGeo.dispose();
    }

    // Curved segmented abdomen
    const abdPts = [
        [0, 0.010 * mS, -0.028 * mS],
        [0, 0.004 * mS, -0.078 * mS],
        [0, -0.016 * mS, -0.128 * mS],
        [0, -0.044 * mS, -0.172 * mS]
    ];
    const abdGeo = makeTaperedTube(abdPts, [0.024 * mS, 0.028 * mS, 0.020 * mS, 0.008 * mS], 12, 8);
    mosquitoGroup.add(markNamedPart(makeMesh('mosquito_abdomen', abdGeo, matAbdomen)));
    abdGeo.dispose();

    const segRingGeo = new THREE.TorusGeometry(0.025 * mS, 0.0045 * mS, 6, 10);
    for (let i = 0; i < 4; i++) {
        const t = 0.22 + i * 0.20;
        const ring = makeMesh(`mosquito_abdomen_band_${i + 1}`, segRingGeo, matChitin);
        ring.position.set(0, (0.006 - t * 0.042) * mS, (-0.042 - t * 0.115) * mS);
        ring.rotation.x = 0.28 * t;
        ring.scale.setScalar(1.0 - i * 0.13);
        mosquitoGroup.add(ring);
    }
    segRingGeo.dispose();

    // Swept translucent-look opaque veined wings (zero double-transparent Z-sort inside amber)
    const wingPts2D = [
        [0, 0], [0.032 * mS, 0.024 * mS], [0.105 * mS, 0.036 * mS],
        [0.168 * mS, 0.018 * mS], [0.182 * mS, -0.004 * mS],
        [0.132 * mS, -0.024 * mS], [0.048 * mS, -0.018 * mS]
    ];
    const wingGeo = makeBeveledExtrude(wingPts2D, 0.003 * mS, 0.001 * mS, { bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const wing = markNamedPart(makeMesh(`mosquito_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matWing, false));
        wing.position.set(sx * 0.018 * mS, 0.042 * mS, 0.006 * mS);
        wing.rotation.set(0.32, sx > 0 ? -0.58 : Math.PI + 0.58, sx * 0.24);
        mosquitoGroup.add(wing);

        const veinGeo = makeTaperedTube([
            [sx * 0.018 * mS, 0.044 * mS, 0.006 * mS],
            [sx * 0.088 * mS, 0.072 * mS, -0.056 * mS],
            [sx * 0.145 * mS, 0.078 * mS, -0.115 * mS]
        ], [0.0038 * mS, 0.0014 * mS], 6, 5);
        mosquitoGroup.add(makeMesh(`mosquito_wing_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matChitin));
        veinGeo.dispose();
    }
    wingGeo.dispose();

    // 6 delicate jointed insect legs tucked gracefully inside the amber volume
    const legSpecs = [
        { tag: 'fore', z0: 0.034, knee: [0.078, 0.048, 0.082], tip: [0.095, -0.068, 0.112] },
        { tag: 'mid', z0: 0.006, knee: [0.102, 0.042, 0.012], tip: [0.118, -0.095, -0.018] },
        { tag: 'hind', z0: -0.022, knee: [0.092, 0.036, -0.076], tip: [0.098, -0.112, -0.145] }
    ];
    for (const spec of legSpecs) {
        for (const sx of [-1, 1]) {
            const legGeo = makeTaperedTube([
                [sx * 0.018 * mS, -0.004 * mS, spec.z0 * mS],
                [sx * spec.knee[0] * mS, spec.knee[1] * mS, spec.knee[2] * mS],
                [sx * spec.tip[0] * mS, spec.tip[1] * mS, spec.tip[2] * mS]
            ], [0.0048 * mS, 0.0032 * mS, 0.0016 * mS], 10, 5);
            mosquitoGroup.add(makeMesh(`mosquito_leg_${spec.tag}_${sx > 0 ? 'l' : 'r'}`, legGeo, matChitin));
            legGeo.dispose();
        }
    }

    // Trapped prehistoric air bubbles & organic flecks suspended inside the amber
    const bubbleGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.095, 0.30, 0.055, 1.05],
        [2, -0.105, 0.62, -0.042, 0.85],
        [3, 0.068, 0.74, -0.048, 0.68],
        [4, -0.078, 0.24, 0.064, 0.92],
        [5, 0.022, 0.82, 0.032, 0.58]
    ]) {
        const bub = makeMesh(`amber_trapped_bubble_${bi}`, bubbleGeo, matAmberCore, false);
        bub.position.set(bx * S, L.amberH * by, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const fleckGeo = makeTaperedTube([[0, 0, 0], [0.036 * S, 0.018 * S, 0.012 * S]], [0.005 * S, 0.002 * S], 5, 5);
    const fleck1 = makeMesh('amber_bark_fleck_1', fleckGeo, matWalnut);
    fleck1.position.set(-0.088 * S, L.amberH * 0.36, 0.048 * S);
    fleck1.rotation.set(0.4, 0.8, 0.3);
    const fleck2 = makeMesh('amber_bark_fleck_2', fleckGeo, matWalnut);
    fleck2.position.set(0.082 * S, L.amberH * 0.64, 0.038 * S);
    fleck2.rotation.set(-0.5, -0.6, 0.9);
    corePivot.add(fleck1, fleck2);
    fleckGeo.dispose();

    // 5. Optional Articulated Brass Inspection Magnifier Arm (Hero Asymmetry)
    if (hasMagnifierArm) {
        const mountX = hasMuseumPedestal ? -L.plinthW * 0.35 : -L.rCradle * 1.12;
        const mountY = hasMuseumPedestal ? L.plinthH + 0.032 * S : L.plinthH * 0.78;
        const mountZ = hasMuseumPedestal ? L.plinthD * 0.22 : 0.04 * S;

        const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.038 * S, 0.036 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]
        ], 14));
        const baseCollar = makeMesh('magnifier_arm_base', baseCollarGeo, matBrass);
        baseCollar.position.set(mountX, mountY - 0.010 * S, mountZ);
        animGroup.add(baseCollar);
        baseCollarGeo.dispose();

        const lensPos = [-L.rAmber * 0.82, L.amberCenterY + 0.04 * S, L.rAmber * L.amberZScale + 0.165 * S];
        const armPts = [
            [mountX, mountY + 0.042 * S, mountZ],
            [mountX - 0.09 * S, L.amberBaseY + L.amberH * 0.22, mountZ + 0.06 * S],
            [mountX - 0.07 * S, L.amberCenterY + 0.02 * S, lensPos[2] - 0.04 * S],
            [lensPos[0] - L.rLens * 0.88, lensPos[1] - 0.015 * S, lensPos[2]]
        ];
        const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.011 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('magnifier_gooseneck_arm', armGeo, matBrass)));
        armGeo.dispose();

        const lensGroup = new THREE.Group();
        lensGroup.name = 'magnifier_lens_head';
        lensGroup.position.set(lensPos[0], lensPos[1], lensPos[2]);
        lensGroup.rotation.set(-0.08, 0.42, 0.06);
        animGroup.add(lensGroup);

        const bezelGeo = new THREE.TorusGeometry(L.rLens, 0.014 * S, 8, 22);
        lensGroup.add(markNamedPart(makeMesh('magnifier_brass_bezel', bezelGeo, matBrass)));
        bezelGeo.dispose();

        const lensGlassGeo = new THREE.CylinderGeometry(L.rLens * 0.94, L.rLens * 0.94, 0.008 * S, 18);
        lensGlassGeo.rotateX(Math.PI * 0.5);
        lensGroup.add(makeMesh('magnifier_optical_lens', lensGlassGeo, matLensGlass, false));
        lensGlassGeo.dispose();

        const knobGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 8);
        const knob = makeMesh('magnifier_thumbscrew', knobGeo, matBrass);
        knob.position.set(-L.rLens - 0.016 * S, 0, 0);
        knob.rotation.z = Math.PI * 0.5;
        lensGroup.add(knob);
        knobGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_amber_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
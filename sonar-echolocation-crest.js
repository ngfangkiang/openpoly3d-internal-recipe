// Asset: sonar_echolocation_crest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (visor_pivot, earflap_l/r_pivot, core_pivot) | Slot: hat (hairOcclusion: none)
// Unified vinyl_chibi acoustic headgear with swept dorsal sonar crest, flip-up HUD visor, and telemetry dial.

export const meta = {
    id: 'sonar_echolocation_crest',
    name: 'Sonar Echolocation Crest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'flip_visor', 'sonar_ping'],
    sceneTags: ['crest', 'sonar', 'echolocation', 'headgear', 'wearable', 'scifi', 'aquatic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_teal',
            options: ['abyssal_teal', 'brass_bathysphere', 'arctic_sonar']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        crestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasSonarArray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Active Ping',
            values: {
                colorway: 'abyssal_teal',
                fitClearance: 1.05,
                crestHeight: 1.0,
                hasSonarArray: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Arctic Recon Circlet',
            values: {
                colorway: 'arctic_sonar',
                fitClearance: 0.95,
                crestHeight: 0.75,
                hasSonarArray: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Grand Bathysphere Crest',
            values: {
                colorway: 'brass_bathysphere',
                fitClearance: 1.15,
                crestHeight: 1.35,
                hasSonarArray: true,
                openAmount: 0.2,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Deep Trench Night Scan',
            values: {
                colorway: 'abyssal_teal',
                fitClearance: 1.05,
                crestHeight: 1.15,
                hasSonarArray: true,
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Flipped Open Sleek',
            values: {
                colorway: 'brass_bathysphere',
                fitClearance: 1.1,
                crestHeight: 0.9,
                hasSonarArray: false,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'deep_sea_diver_helm',
        'hydro_sonar_beacon',
        'abyssal_ranger_suit',
        'sonar_pulse_ring_vfx'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'brass_bathysphere', 'arctic_sonar'], 'abyssal_teal');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const crestHeight = clamp(options.crestHeight, 0.75, 1.35, 1.0);
    const hasSonarArray = options.hasSonarArray !== undefined ? Boolean(options.hasSonarArray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestHeight, hasSonarArray, openAmount, nightMode, scale: S });

    const PALETTES = {
        abyssal_teal: {
            shell: '#1E5B70',
            metal: '#B8C4D0',
            trim: '#2B343E',
            liner: '#343C46',
            visor: '#6EE2F5',
            core: '#00E5FF'
        },
        brass_bathysphere: {
            shell: '#5E382A',
            metal: '#D4A24C',
            trim: '#3B424C',
            liner: '#4A3A32',
            visor: '#F6C86E',
            core: '#FF9E2C'
        },
        arctic_sonar: {
            shell: '#DCE8F2',
            metal: '#7D8E9E',
            trim: '#2F6FD6',
            liner: '#4A5562',
            visor: '#8FD3F4',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const L = strictLayout({
        S,
        rx: Math.max(0.215 * S, (clr.innerRx || 0.22) * S),
        rz: Math.max(0.225 * S, (clr.innerRz || 0.23) * S),
        bandY: 0.028 * S,
        rBand: 0.018 * S,
        crestH: 0.145 * S * crestHeight,
        browY: 0.046 * S,
        napeY: 0.038 * S,
        visorPivotY: 0.03 * S,
        visorPivotZ: Math.max(0.225 * S, (clr.innerRz || 0.23) * S) * 0.44,
        hasSonarArray
    });

    const matShell = makeMat('mat_crest_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_crest_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.9
    });
    const matTrim = makeMat('mat_crest_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.32,
        hdrMetalness: 0.72,
        microKind: 'knurled_grip'
    });
    const matLiner = makeMat('mat_crest_liner', 'secondary_trim', {
        color: pal.liner,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visor,
        roughness: 0.1,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_sonar_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.1,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.3,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.65, 1.35] });

    const matDialDecal = makeCanvasDecal('mat_sonar_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#0D1E28';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.max(2, w * 0.018);
        for (const frac of [0.3, 0.58, 0.86]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
        ctx.lineWidth = Math.max(1.5, w * 0.01);
        ctx.beginPath();
        ctx.moveTo(cx - rMax * 0.9, cy);
        ctx.lineTo(cx + rMax * 0.9, cy);
        ctx.moveTo(cx, cy - rMax * 0.9);
        ctx.lineTo(cx, cy + rMax * 0.9);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 229, 255, 0.32)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rMax * 0.86, -0.85, -0.25);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx + rMax * 0.42, cy - rMax * 0.34, w * 0.032, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#E8FAFF';
        ctx.fillText('42kHz', cx, cy + rMax * 0.72, rMax * 1.1);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.05,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        if (matByName.mat_crest_shell) matByName.mat_crest_shell.color.set(p.shell);
        if (matByName.mat_crest_metal) matByName.mat_crest_metal.color.set(p.metal);
        if (matByName.mat_crest_trim) matByName.mat_crest_trim.color.set(p.trim);
        if (matByName.mat_crest_liner) matByName.mat_crest_liner.color.set(p.liner);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.visor);
        if (matByName.mat_sonar_core) {
            matByName.mat_sonar_core.color.set(p.core);
            setDayEmissive(matByName.mat_sonar_core, p.core, 0.3);
            setNightEmissive(matByName.mat_sonar_core, p.core, 1.5);
        }
        if (matByName.mat_sonar_dial_decal) {
            setDayEmissive(matByName.mat_sonar_dial_decal, p.core, 0.22);
            setNightEmissive(matByName.mat_sonar_dial_decal, p.core, 0.95);
        }
    });

    // 1. Primary Circlet Headband + Inner Comfort Gasket (Strictly Clearing Host Skull Cavity)
    const bandPts = [];
    const linerPts = [];
    const bandSteps = 28;
    for (let i = 0; i < bandSteps; i++) {
        const a = (i / bandSteps) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const browLift = Math.max(0, sa) * 0.012 * S;
        bandPts.push([(L.rx + L.rBand) * ca, L.bandY + browLift, (L.rz + L.rBand) * sa]);
        linerPts.push([(L.rx + 0.008 * S) * ca, L.bandY - 0.004 * S + browLift, (L.rz + 0.008 * S) * sa]);
    }
    const circletBand = markNamedPart(makeMesh(
        'circlet_headband',
        makeTaperedTube(bandPts, L.rBand, 36, 10, { closed: true, profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0] }),
        matShell
    ));
    const comfortLiner = makeMesh(
        'circlet_comfort_liner',
        makeTaperedTube(linerPts, 0.009 * S, 32, 8, { closed: true, profile: 'round', aspect: 1.2, normalHint: [0, 1, 0] }),
        matLiner
    );
    animGroup.add(circletBand, comfortLiner);

    // Metallic rim rivets around the headband
    const rRivet = 0.0075 * S;
    for (const deg of [-145, -110, -52, 52, 110, 145]) {
        const rad = (deg * Math.PI) / 180;
        const rivet = makeMesh(
            `band_rivet_${deg < 0 ? 'r' : 'l'}_${Math.abs(deg)}`,
            makeLatheProfile([[0, 0], [rRivet, 0], [rRivet, 0.005 * S], [rRivet * 0.55, 0.009 * S], [0, 0.009 * S]], 8),
            matMetal
        );
        const cx = (L.rx + L.rBand * 1.85) * Math.sin(rad);
        const cz = (L.rz + L.rBand * 1.85) * Math.cos(rad);
        rivet.position.set(cx, L.bandY + Math.max(0, Math.cos(rad)) * 0.012 * S, cz);
        rivet.lookAt(cx * 2, rivet.position.y, cz * 2);
        rivet.rotateX(Math.PI * 0.5);
        animGroup.add(rivet);
    }

    // 2. Forehead Brow Acoustic Emitter Housing + Recessed Transducer Bay + Energy Core
    const browHousing = markNamedPart(makeMesh(
        'brow_emitter_housing',
        makeRoundedBox(0.138 * S, 0.076 * S, 0.068 * S, 0.016 * S, 2, 2.4),
        matShell
    ));
    browHousing.position.set(0, L.browY, L.rz + 0.026 * S);
    const browTrimCollar = makeMesh(
        'brow_trim_collar',
        makeRoundedBox(0.152 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    browTrimCollar.position.set(0, L.browY - 0.028 * S, L.rz + 0.024 * S);
    const browRecess = makeMesh(
        'brow_transducer_bay',
        makeRecessedPanel(0.088 * S, 0.056 * S, 0.024 * S, 0.012 * S, 0.013 * S, 0.004 * S, { upAxis: '+z' }),
        matMetal
    );
    browRecess.position.set(0, L.browY + 0.002 * S, L.rz + 0.063 * S);
    animGroup.add(browHousing, browTrimCollar, browRecess);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browY + 0.002 * S, L.rz + 0.072 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rCore = 0.021 * S;
    const sonarCoreGem = makeMesh(
        'sonar_transducer_core',
        makeFaceted(new THREE.OctahedronGeometry(rCore, 0)),
        matCore,
        false
    );
    sonarCoreGem.scale.set(1.0, 1.0, 0.65);
    const emitterBezel = makeMesh(
        'sonar_emitter_ring',
        makeLatheProfile([
            [0, -0.008 * S],
            [0.028 * S, -0.008 * S],
            [0.032 * S, 0.002 * S],
            [0.026 * S, 0.006 * S],
            [0.019 * S, 0.002 * S],
            [0, 0.002 * S]
        ], 14),
        matMetal
    );
    emitterBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(sonarCoreGem, emitterBezel);

    // 3. Swept Sagittal Dorsal Crest Spine + Primary Fin + Flanking Acoustic Resonator Vanes
    const spinePts = [
        [0, L.browY + 0.026 * S, L.rz + 0.022 * S],
        [0, 0.118 * S + L.crestH * 0.18, L.rz * 0.48],
        [0, 0.146 * S + L.crestH * 0.24, -0.02 * S],
        [0, 0.122 * S + L.crestH * 0.14, -L.rz * 0.58],
        [0, L.napeY + 0.022 * S, -(L.rz + 0.018 * S)]
    ];
    const dorsalSpine = markNamedPart(makeMesh(
        'dorsal_crest_spine',
        makeTaperedTube(spinePts, [0.022 * S, 0.024 * S, 0.022 * S, 0.02 * S, 0.022 * S], 20, 10, {
            profile: 'd_trim',
            aspect: 1.2,
            normalHint: [0, 1, 0]
        }),
        matMetal
    ));
    animGroup.add(dorsalSpine);

    // Primary dorsal acoustic fin (axis: 'x' maps 2D [u, v] -> 3D [-w, v, u] so u = +Z, v = +Y)
    const finPts2D = [
        [L.rz + 0.006 * S, L.browY + 0.028 * S],
        [L.rz * 0.65, 0.128 * S + L.crestH * 0.62],
        [L.rz * 0.12, 0.148 * S + L.crestH * 0.96],
        [-L.rz * 0.58, 0.142 * S + L.crestH * 1.0],
        [-L.rz * 1.22, 0.116 * S + L.crestH * 0.72],
        [-L.rz * 0.98, 0.095 * S + L.crestH * 0.34],
        [-L.rz * 0.85, L.napeY + 0.024 * S],
        [-L.rz * 0.35, 0.116 * S + L.crestH * 0.12],
        [L.rz * 0.28, 0.122 * S + L.crestH * 0.14]
    ];
    const primaryFinGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(finPts2D, 0.02 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        0.16,
        0.35
    );
    const primaryFin = markNamedPart(makeMesh('dorsal_sonar_fin_main', primaryFinGeo, matShell));
    animGroup.add(primaryFin);

    // glowing acoustic resonance strip embedded along the upper-rear dorsal fin
    const finGlowPts = [
        [0, 0.132 * S + L.crestH * 0.56, L.rz * 0.52],
        [0, 0.146 * S + L.crestH * 0.86, 0.0],
        [0, 0.136 * S + L.crestH * 0.88, -L.rz * 0.64],
        [0, 0.116 * S + L.crestH * 0.68, -L.rz * 1.08]
    ];
    const dorsalGlowStrip = makeMesh(
        'dorsal_sonar_glow_strip',
        makeTaperedTube(finGlowPts, [0.006 * S, 0.011 * S, 0.01 * S, 0.005 * S], 14, 8),
        matCore,
        false
    );
    animGroup.add(dorsalGlowStrip);

    // Flanking secondary acoustic resonator vanes (Left / Right)
    const sideVanePts2D = [
        [L.rz * 0.62, 0.108 * S + L.crestH * 0.16],
        [L.rz * 0.18, 0.138 * S + L.crestH * 0.56],
        [-L.rz * 0.42, 0.136 * S + L.crestH * 0.68],
        [-L.rz * 0.94, 0.106 * S + L.crestH * 0.44],
        [-L.rz * 0.62, 0.098 * S + L.crestH * 0.14]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const vaneGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(sideVanePts2D, 0.012 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }),
            0.14,
            0.35
        );
        const vane = makeMesh(`dorsal_resonator_vane_${tag}`, vaneGeo, matTrim);
        vane.position.set(sgn * 0.036 * S, -0.008 * S, 0);
        vane.rotation.z = -sgn * 0.24;
        const strutFront = makeStrutBetween(
            `vane_strut_fwd_${tag}`,
            [0, 0.124 * S + L.crestH * 0.18, L.rz * 0.36],
            [sgn * 0.044 * S, 0.118 * S + L.crestH * 0.24, L.rz * 0.32],
            0.008 * S,
            matMetal,
            { embed: 0.012 * S, parent: animGroup }
        );
        const strutRear = makeStrutBetween(
            `vane_strut_aft_${tag}`,
            [0, 0.118 * S + L.crestH * 0.14, -L.rz * 0.46],
            [sgn * 0.046 * S, 0.112 * S + L.crestH * 0.22, -L.rz * 0.44],
            0.008 * S,
            matMetal,
            { embed: 0.012 * S, parent: animGroup }
        );
        animGroup.add(vane, strutFront, strutRear);
    }

    // 4. Rear Occipital Battery / Telemetry Counterweight Pack (Back-3/4 & Top-Down Detail)
    const napePack = markNamedPart(makeMesh(
        'occipital_sonar_pack',
        makeRoundedBox(0.142 * S, 0.084 * S, 0.064 * S, 0.016 * S, 2, 2.4),
        matShell
    ));
    napePack.position.set(0, L.napeY, -(L.rz + 0.028 * S));
    animGroup.add(napePack);

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(
            `nape_heatsink_rib_${i + 1}`,
            makeRoundedBox(0.102 * S, 0.01 * S, 0.016 * S, 0.003 * S, 2, 2.2),
            matTrim
        );
        fin.position.set(0, L.napeY - 0.022 * S + i * 0.022 * S, -(L.rz + 0.062 * S));
        animGroup.add(fin);
    }

    // Top-rear circular telemetry dial housing + 256px procedural sonar sweep dial
    const rDial = 0.032 * S;
    const dialBezel = makeMesh(
        'nape_telemetry_dial_bezel',
        makeLatheProfile([
            [0, 0],
            [rDial * 1.12, 0],
            [rDial * 1.08, 0.014 * S],
            [rDial * 0.94, 0.016 * S],
            [0, 0.016 * S]
        ], 16),
        matMetal
    );
    dialBezel.position.set(0, L.napeY + 0.042 * S, -(L.rz + 0.03 * S));
    dialBezel.rotation.x = -0.35;
    animGroup.add(dialBezel);
    mountSurfaceDecal('nape_sonar_dial_face', dialBezel, matDialDecal, [rDial * 1.72, rDial * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 5. Articulated Flip-Up Sonar HUD Visor (visor_pivot -> visor_open_offset)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOpenOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * ((74 * Math.PI) / 180), 0, 0]
    });

    const visorArcPts = [];
    const visorTopPts = [];
    const visorBotPts = [];
    const arcRx = L.rx + 0.046 * S;
    const arcRz = L.rz + 0.064 * S;
    const arcSteps = 12;
    const maxArcRad = (62 * Math.PI) / 180;
    for (let i = 0; i <= arcSteps; i++) {
        const u = i / arcSteps;
        const ang = -maxArcRad + u * (maxArcRad * 2);
        const vx = arcRx * Math.sin(ang);
        const vz = -L.visorPivotZ + arcRz * Math.cos(ang);
        visorArcPts.push([vx, -0.026 * S, vz]);
        visorTopPts.push([vx, 0.008 * S, vz]);
        visorBotPts.push([vx, -0.06 * S, vz]);
    }

    const visorLensProfile = [
        [-0.004 * S, -0.032 * S],
        [0.004 * S, -0.032 * S],
        [0.004 * S, 0.032 * S],
        [-0.004 * S, 0.032 * S]
    ];
    const visorLens = markNamedPart(makeMesh(
        'sonar_hud_visor_lens',
        makeLoftSurface(visorArcPts, [
            { t: 0.0, profile: visorLensProfile, scaleX: 0.9, scaleY: 0.72 },
            { t: 0.25, profile: visorLensProfile, scaleX: 1.0, scaleY: 0.96 },
            { t: 0.5, profile: visorLensProfile, scaleX: 1.0, scaleY: 1.05 },
            { t: 0.75, profile: visorLensProfile, scaleX: 1.0, scaleY: 0.96 },
            { t: 1.0, profile: visorLensProfile, scaleX: 0.9, scaleY: 0.72 }
        ], { tubularSeg: 18, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }),
        matVisor,
        false
    ));
    const visorFrameTop = makeMesh(
        'sonar_visor_frame_top',
        makeTaperedTube(visorTopPts, 0.008 * S, 18, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }),
        matMetal
    );
    const visorFrameBot = makeMesh(
        'sonar_visor_frame_bot',
        makeTaperedTube(visorBotPts, 0.006 * S, 18, 8, { profile: 'd_trim', aspect: 1.0, normalHint: [0, 1, 0] }),
        matTrim
    );
    visorOpenOffset.add(visorLens, visorFrameTop, visorFrameBot);

    // Temple trunnion arms bridging visor ends cleanly to the headband pivot
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const endPt = idx === 0 ? visorArcPts[visorArcPts.length - 1] : visorArcPts[0];
        const trunnionX = sgn * (L.rx + 0.022 * S);
        const arm = makeStrutBetween(
            `visor_temple_arm_${tag}`,
            [trunnionX, 0, 0],
            [endPt[0], 0.002 * S, endPt[2]],
            0.009 * S,
            matMetal,
            { embed: 0.012 * S, parent: visorOpenOffset }
        );
        const hingeCap = makeMesh(
            `visor_trunnion_cap_${tag}`,
            makeLatheProfile([
                [0, -0.012 * S],
                [0.018 * S, -0.012 * S],
                [0.018 * S, 0.012 * S],
                [0.012 * S, 0.016 * S],
                [0, 0.016 * S]
            ], 12),
            matMetal
        );
        hingeCap.position.set(trunnionX, 0, 0);
        hingeCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        visorOpenOffset.add(arm, hingeCap);
    }

    // 6. Articulated Acoustic Sonar Ear-Fins (earflap_l_pivot / earflap_r_pivot)
    const earFinPts2D = [
        [0.036 * S, 0.028 * S],
        [-0.048 * S, 0.095 * S],
        [-0.145 * S, 0.118 * S],
        [-0.105 * S, 0.012 * S],
        [-0.088 * S, -0.052 * S],
        [0.018 * S, -0.038 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const earPivot = markNamedPart(mountPivotAtLocal(
            `earflap_${tag}_pivot`,
            animGroup,
            [sgn * (L.rx + 0.028 * S), L.bandY, 0.012 * S],
            {
                role: 'acoustic_earfin',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-5, 35] : [-35, 5] },
                defaultOpenRatio: openAmount
            }
        ));
        const earOffset = makeOffsetGroup(earPivot, `earflap_${tag}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.42]
        });

        // Sculpted rotary hydrophone hub embedded into the circlet side
        const hub = makeMesh(
            `ear_hydrophone_hub_${tag}`,
            makeLatheProfile([
                [0, -0.024 * S],
                [0.032 * S, -0.024 * S],
                [0.036 * S, 0.0],
                [0.03 * S, 0.022 * S],
                [0.016 * S, 0.028 * S],
                [0, 0.028 * S]
            ], 14),
            matMetal
        );
        hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

        const earFinGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(earFinPts2D, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }),
            0.16,
            0.35
        );
        const earFin = makeMesh(`ear_sonar_fin_${tag}`, earFinGeo, matShell);
        earFin.position.set(sgn * 0.016 * S, 0, 0);
        earFin.rotation.y = sgn * 0.18;

        const earGlowRing = makeMesh(
            `ear_ping_ring_${tag}`,
            makeLatheProfile([
                [0, 0],
                [0.022 * S, 0],
                [0.022 * S, 0.008 * S],
                [0, 0.008 * S]
            ], 12),
            matCore,
            false
        );
        earGlowRing.position.set(sgn * 0.027 * S, 0, 0);
        earGlowRing.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

        earOffset.add(hub, earFin, earGlowRing);
    }

    // 7. Structure Knob: Dorsal Acoustic Wave-Guide Arches + Asymmetric Left Telemetry Boom
    if (hasSonarArray) {
        const archZs = [L.rz * 0.18, -L.rz * 0.34];
        const archWidths = [0.092 * S, 0.078 * S];
        const archHeights = [0.056 * S, 0.068 * S];
        for (let i = 0; i < archZs.length; i++) {
            const zPos = archZs[i];
            const hw = archWidths[i];
            const baseY = 0.118 * S + L.crestH * 0.28;
            const peakY = baseY + archHeights[i] + L.crestH * 0.32;
            const archPts = [
                [-hw, baseY, zPos],
                [-hw * 0.72, peakY * 0.92, zPos - 0.01 * S],
                [0, peakY, zPos - 0.016 * S],
                [hw * 0.72, peakY * 0.92, zPos - 0.01 * S],
                [hw, baseY, zPos]
            ];
            const waveArch = makeMesh(
                `sonar_waveguide_arch_${i + 1}`,
                makeTaperedTube(archPts, 0.0075 * S, 16, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }),
                matMetal
            );
            const nodeTip = makeMesh(
                `sonar_arch_node_${i + 1}`,
                makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)),
                matCore,
                false
            );
            nodeTip.position.set(0, peakY + 0.006 * S, zPos - 0.016 * S);
            const leftFoot = makeStrutBetween(
                `arch_foot_l_${i + 1}`,
                [0.032 * S, 0.112 * S + L.crestH * 0.18, zPos],
                [hw, baseY, zPos],
                0.006 * S,
                matTrim,
                { embed: 0.01 * S, parent: animGroup }
            );
            const rightFoot = makeStrutBetween(
                `arch_foot_r_${i + 1}`,
                [-0.032 * S, 0.112 * S + L.crestH * 0.18, zPos],
                [-hw, baseY, zPos],
                0.006 * S,
                matTrim,
                { embed: 0.01 * S, parent: animGroup }
            );
            animGroup.add(waveArch, nodeTip, leftFoot, rightFoot);
        }

        // Hero Asymmetry: Left-side rear-temple acoustic rangefinder antenna whip + sensor pod
        const boomBase = [L.rx * 0.86, L.bandY + 0.018 * S, -L.rz * 0.62];
        const boomPod = markNamedPart(makeMesh(
            'asym_telemetry_pod_l',
            makeRoundedBox(0.036 * S, 0.044 * S, 0.056 * S, 0.01 * S, 2, 2.3),
            matTrim
        ));
        boomPod.position.set(boomBase[0], boomBase[1], boomBase[2]);
        const antPts = [
            [boomBase[0], boomBase[1] + 0.016 * S, boomBase[2]],
            [boomBase[0] + 0.024 * S, boomBase[1] + 0.095 * S, boomBase[2] - 0.025 * S],
            [boomBase[0] + 0.032 * S, boomBase[1] + 0.175 * S + L.crestH * 0.25, boomBase[2] - 0.052 * S]
        ];
        const antennaWhip = makeMesh(
            'asym_sonar_antenna_l',
            makeTaperedTube(antPts, [0.007 * S, 0.0048 * S, 0.0032 * S], 10, 8),
            matMetal
        );
        const antBeacon = makeMesh(
            'asym_sonar_beacon_l',
            makeFaceted(new THREE.OctahedronGeometry(0.01 * S, 0)),
            matCore,
            false
        );
        antBeacon.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
        animGroup.add(boomPod, antennaWhip, antBeacon);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('vfx_emitter', corePivot, [0, 0, 0.022 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_crest_circlet',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.085 * S + L.crestH * 0.3, -0.01 * S],
        halfExtents: [L.rx + 0.055 * S, 0.09 * S + L.crestH * 0.42, L.rz + 0.075 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_sonar_visor',
        type: 'box',
        parentNode: visorOpenOffset,
        center: [0, -0.026 * S, L.rz * 0.45],
        halfExtents: [L.rx + 0.05 * S, 0.042 * S, 0.08 * S],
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
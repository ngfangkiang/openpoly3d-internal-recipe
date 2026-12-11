// Asset: wireless_studio_headphones | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D Showcase: Over-Ear Wireless Studio Headphones with Articulated Yokes, Plush Cushions & Optional Stand/Boom Mic
export const meta = {
    id: 'wireless_studio_headphones',
    name: 'Wireless Studio Headphones',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'articulated_earcups'],
    sceneTags: ['headphones', 'audio', 'studio', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'porcelain_silver', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupDepth: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasBoomMic: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Graphite Stand', values: { colorway: 'studio_graphite', accentColor: '', cupDepth: 0.14, hasStand: true, hasBoomMic: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact On-Desk Pair', values: { colorway: 'porcelain_silver', accentColor: '', cupDepth: 0.11, hasStand: false, hasBoomMic: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Broadcast Rig', values: { colorway: 'cobalt_pro', accentColor: '', cupDepth: 0.18, hasStand: true, hasBoomMic: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night ANC Glow', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', cupDepth: 0.14, hasStand: true, hasBoomMic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Porcelain Headset', values: { colorway: 'porcelain_silver', accentColor: '#FF9E2C', cupDepth: 0.16, hasStand: false, hasBoomMic: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['usb_condenser_microphone', 'studio_audio_interface', 'desktop_dac_amplifier', 'minimal_smartwatch_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'porcelain_silver', 'cobalt_pro'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupDepth = clamp(options.cupDepth, 0.11, 0.18, 0.14);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasBoomMic = options.hasBoomMic !== undefined ? Boolean(options.hasBoomMic) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupDepth, hasStand, hasBoomMic, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: { shell: '#2E3440', metal: '#B8C4D0', leather: '#242830', fabric: '#1C2028', plinth: '#232730', glow: '#00E5FF' },
        porcelain_silver: { shell: '#EAE5DC', metal: '#D4B584', leather: '#8C6242', fabric: '#3B342E', plinth: '#2B2826', glow: '#FF9E2C' },
        cobalt_pro: { shell: '#2A5AA8', metal: '#4A5462', leather: '#262B34', fabric: '#1B2230', plinth: '#1E2430', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const standLiftY = hasStand ? 0.28 * S : 0.0;
    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH: 0.11 * S,
        plinthD: 0.50 * S,
        standLiftY,
        cupY: standLiftY + 0.30 * S,
        cupX: 0.255 * S,
        rCupH: 0.235 * S,
        rCupZ: 0.195 * S,
        cupThick: cupDepth * S,
        rCushionTube: 0.048 * S,
        archBaseY: standLiftY + 0.60 * S,
        archRx: 0.335 * S,
        archRy: 0.365 * S,
        archTopY: standLiftY + 0.60 * S + 0.365 * S,
        bandHalfW: 0.068 * S,
        bandPadHalfW: 0.056 * S,
        yokeTopY: standLiftY + 0.50 * S
    });

    const matShell = makeMat('mat_hp_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.28, metalness: 0.34, hdrMetalness: 0.72, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_hp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_hp_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'leather', normalScale: 0.75
    });
    const matFabric = makeMat('mat_hp_fabric', 'secondary_trim', {
        color: pal.fabric, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
    });
    const matPlinth = makeMat('mat_hp_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'rubber', normalScale: 0.55
    });
    const matGlass = makeMat('mat_hp_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_hp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hp_shell) matByName.mat_hp_shell.color.set(p.shell);
        if (matByName.mat_hp_metal) matByName.mat_hp_metal.color.set(p.metal);
        if (matByName.mat_hp_leather) matByName.mat_hp_leather.color.set(p.leather);
        if (matByName.mat_hp_fabric) matByName.mat_hp_fabric.color.set(p.fabric);
        if (matByName.mat_hp_plinth) matByName.mat_hp_plinth.color.set(p.plinth);
        if (matByName.mat_hp_glow) {
            matByName.mat_hp_glow.color.set(g);
            setDayEmissive(matByName.mat_hp_glow, g, 0.35);
            setNightEmissive(matByName.mat_hp_glow, g, 1.55);
        }
    });

    const matLogoDecal = makeCanvasDecal('mat_hp_logo_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.24, Math.PI * 0.2, Math.PI * 1.8);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SP', cx, cy + 4, w * 0.42);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.18 });

    const makeChannelDecal = (label) => makeCanvasDecal(`mat_hp_channel_${label.toLowerCase()}`, (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#5B6474';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#CFD8E3';
        ctx2d.font = 'bold 128px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(label, w * 0.5, h * 0.52, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.82, metalness: 0.04 });

    const matDecalL = makeChannelDecal('L');
    const matDecalR = makeChannelDecal('R');

    if (hasStand) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthCollar = makeMesh(
            'showcase_plinth_collar',
            makeRoundedBox(L.plinthW * 0.86, 0.018 * S, L.plinthD * 0.82, 0.012 * S, 2, 2.5),
            matMetal
        );
        plinthCollar.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthCollar);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_hp_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('STUDIO PRO ANC', 34, h * 0.36, w * 0.62);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('40MM PLANAR · HI-RES', 34, h * 0.68, w * 0.60);
            const barHeights = [26, 48, 72, 54, 84, 42, 62];
            for (let i = 0; i < barHeights.length; i++) {
                const bh = barHeights[i];
                ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#A8B8CC';
                ctx2d.fillRect(w - 150 + i * 18, h * 0.5 - bh * 0.5, 10, bh);
            }
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.058 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearDock = makeMesh(
            'showcase_plinth_rear_dock',
            makeRecessedPanel(0.22 * S, 0.056 * S, 0.028 * S, 0.014 * S, 0.016 * S, 0.005 * S),
            matMetal
        );
        rearDock.rotation.y = Math.PI;
        rearDock.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearDock);

        const standSpinePts = [
            [0, L.plinthH - 0.015 * S, -0.10 * S],
            [0, L.plinthH + 0.16 * S, -0.15 * S],
            [0, L.plinthH + 0.44 * S, -0.16 * S],
            [0, L.archTopY - 0.18 * S, -0.11 * S],
            [0, L.archTopY - 0.052 * S, -0.015 * S]
        ];
        const standPost = markNamedPart(makeMesh(
            'showcase_stand_post',
            makeTaperedTube(standSpinePts, [0.036 * S, 0.030 * S, 0.026 * S, 0.024 * S, 0.022 * S], 22, 12, {
                profile: 'd_trim', aspect: 0.65, widthHint: [1, 0, 0]
            }),
            matMetal
        ));
        animGroup.add(standPost);

        const cradlePts = [
            [-0.085 * S, L.archTopY - 0.068 * S, 0],
            [-0.042 * S, L.archTopY - 0.046 * S, 0],
            [0, L.archTopY - 0.040 * S, 0],
            [0.042 * S, L.archTopY - 0.046 * S, 0],
            [0.085 * S, L.archTopY - 0.068 * S, 0]
        ];
        const standCradle = makeMesh(
            'showcase_stand_cradle',
            makeTaperedTube(cradlePts, 0.052 * S, 14, 10, {
                profile: 'strap', aspect: 0.34, widthHint: [0, 0, 1]
            }),
            matPlinth
        );
        animGroup.add(standCradle);
    }

    const archPts = [];
    const padPts = [];
    const archSteps = 20;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const theta = Math.PI * (1 - u);
        const cx = Math.cos(theta) * L.archRx;
        const cy = L.archBaseY + Math.sin(theta) * L.archRy;
        archPts.push([cx, cy, 0]);
        if (i >= 3 && i <= archSteps - 3) {
            padPts.push([
                Math.cos(theta) * (L.archRx - 0.022 * S),
                L.archBaseY + Math.sin(theta) * (L.archRy - 0.022 * S),
                0
            ]);
        }
    }

    const headbandOuter = markNamedPart(makeMesh(
        'headband_arch_outer',
        makeTaperedTube(archPts, L.bandHalfW, 32, 14, {
            profile: 'strap', aspect: 0.36, widthHint: [0, 0, 1]
        }),
        matShell
    ));
    animGroup.add(headbandOuter);

    const headbandPad = markNamedPart(makeMesh(
        'headband_cushion_pad',
        makeTaperedTube(padPts, L.bandPadHalfW, 24, 12, {
            profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
        }),
        matLeather
    ));
    animGroup.add(headbandPad);

    const headbandSpine = makeMesh(
        'headband_crown_spine',
        makeTaperedTube(archPts.slice(5, 16), 0.016 * S, 18, 8, {
            profile: 'd_trim', aspect: 0.55, widthHint: [0, 0, 1]
        }),
        matMetal
    );
    headbandSpine.position.y = 0.018 * S;
    animGroup.add(headbandSpine);

    const cupLatheProfile = [
        [0, 0],
        [L.rCupH * 0.56, 0.004 * S],
        [L.rCupH * 0.88, 0.022 * S],
        [L.rCupH * 0.99, L.cupThick * 0.42],
        [L.rCupH * 0.96, L.cupThick * 0.78],
        [L.rCupH * 0.78, L.cupThick * 0.96],
        [L.rCupH * 0.54, L.cupThick],
        [0, L.cupThick]
    ];
    const cupShellBaseGeo = bakeConvexEdgeHighlight(
        makeLatheProfile(cupLatheProfile, 28, [1.0, 1.0, L.rCupZ / L.rCupH], 42)
    );

    const bezelGeo = new THREE.TorusGeometry(L.rCupH * 0.66, 0.012 * S, 10, 28);
    bezelGeo.scale(1.0, L.rCupZ / L.rCupH, 1.0);
    const ledRingGeo = new THREE.TorusGeometry(L.rCupH * 0.56, 0.006 * S, 8, 28);
    ledRingGeo.scale(1.0, L.rCupZ / L.rCupH, 1.0);
    const cushionGeo = new THREE.TorusGeometry(L.rCupH * 0.76, L.rCushionTube, 14, 30);
    cushionGeo.scale(1.0, L.rCupZ / L.rCupH, 1.32);

    const touchCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCupH * 0.52, 0.002 * S],
        [L.rCupH * 0.54, 0.014 * S],
        [L.rCupH * 0.48, 0.022 * S],
        [0, 0.024 * S]
    ], 24, [1.0, 1.0, L.rCupZ / L.rCupH], 36);

    const glassCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCupH * 0.51, 0.003 * S],
        [L.rCupH * 0.46, 0.016 * S],
        [0, 0.020 * S]
    ], 24, [1.0, 1.0, L.rCupZ / L.rCupH], 36);

    const baffleGeo = new THREE.CylinderGeometry(L.rCupH * 0.70, L.rCupH * 0.70, 0.016 * S, 24);
    baffleGeo.scale(1.0, 1.0, L.rCupZ / L.rCupH);

    let earcupLOffsetRef = null;

    for (const side of ['l', 'r']) {
        const sx = side === 'l' ? 1 : -1;
        const sliderHousing = markNamedPart(makeMesh(
            `slider_housing_${side}`,
            makeRoundedBox(0.056 * S, 0.088 * S, 0.132 * S, 0.014 * S, 2, 2.5),
            matMetal
        ));
        sliderHousing.position.set(sx * L.archRx, L.archBaseY - 0.015 * S, 0);
        animGroup.add(sliderHousing);

        const railEnd = [sx * (L.cupX + 0.055 * S), L.yokeTopY, 0];
        const railStart = [sx * L.archRx, L.archBaseY - 0.04 * S, 0];
        const sliderRail = makeStrutBetween(
            `slider_rail_${side}`, railStart, railEnd, [0.018 * S, 0.016 * S], matMetal,
            { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
        );
        sliderRail.scale.z = 1.65;

        const knuckle = makeMesh(
            `yoke_knuckle_${side}`,
            makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.5),
            matMetal
        );
        knuckle.position.set(railEnd[0], railEnd[1], 0);
        animGroup.add(knuckle);

        const earcupPivot = markNamedPart(mountPivotAtLocal(`earcup_${side}_pivot`, animGroup, [sx * L.cupX, L.cupY, 0], {
            role: 'hinge_swivel',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-20, 90] : [-90, 20] }
        }));

        const earcupOffset = makeOffsetGroup(earcupPivot, `earcup_${side}_offset`, { rot: [0, 0, -sx * 0.12] });
        if (side === 'l') earcupLOffsetRef = earcupOffset;

        const yokeTopLocal = [sx * 0.052 * S, L.rCupH + 0.028 * S, 0];
        const yokeCap = makeMesh(
            `yoke_swivel_cap_${side}`,
            new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.036 * S, 12),
            matMetal
        );
        yokeCap.position.set(yokeTopLocal[0], yokeTopLocal[1], 0);
        earcupOffset.add(yokeCap);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pinPos = [sx * (L.cupThick * 0.42), 0, sz * (L.rCupZ + 0.016 * S)];
            const midPos = [sx * (L.cupThick * 0.54), L.rCupH * 0.72, sz * (L.rCupZ * 0.88)];
            const armGeo = makeTaperedTube([yokeTopLocal, midPos, pinPos], [0.016 * S, 0.013 * S, 0.014 * S], 14, 8, {
                profile: 'd_trim', aspect: 0.72, widthHint: [0, 0, 1]
            });
            earcupOffset.add(makeMesh(`yoke_arm_${side}_${zTag}`, armGeo, matMetal));

            const pinMesh = makeMesh(
                `yoke_pin_${side}_${zTag}`,
                new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.034 * S, 10),
                matMetal
            );
            pinMesh.rotation.x = Math.PI * 0.5;
            pinMesh.position.set(pinPos[0], pinPos[1], pinPos[2] - sz * 0.012 * S);
            earcupOffset.add(pinMesh);
        }

        const shell = markNamedPart(makeMesh(`earcup_shell_${side}`, cupShellBaseGeo, matShell));
        shell.rotation.z = -sx * Math.PI * 0.5;
        shell.position.set(0, 0, 0);
        earcupOffset.add(shell);

        const bezel = makeMesh(`earcup_bezel_${side}`, bezelGeo, matMetal);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.cupThick - 0.008 * S), 0, 0);
        earcupOffset.add(bezel);

        const ledRing = makeMesh(`earcup_led_ring_${side}`, ledRingGeo, matGlow, false);
        ledRing.rotation.y = Math.PI * 0.5;
        ledRing.position.set(sx * (L.cupThick + 0.002 * S), 0, 0);
        earcupOffset.add(ledRing);

        const touchCap = makeMesh(`earcup_touch_cap_${side}`, touchCapGeo, matPlinth);
        touchCap.rotation.z = -sx * Math.PI * 0.5;
        touchCap.position.set(sx * (L.cupThick - 0.006 * S), 0, 0);
        earcupOffset.add(touchCap);

        const logoDiameter = L.rCupZ * 0.86;
        mountSurfaceDecal(`earcup_logo_${side}`, touchCap, matLogoDecal, [logoDiameter, logoDiameter], {
            face: sx > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: earcupOffset
        });

        const glassLens = makeMesh(`earcup_glass_lens_${side}`, glassCapGeo, matGlass, false);
        glassLens.rotation.z = -sx * Math.PI * 0.5;
        glassLens.position.set(sx * (L.cupThick + 0.004 * S), 0, 0);
        earcupOffset.add(glassLens);

        const cushion = markNamedPart(makeMesh(`earcup_cushion_${side}`, cushionGeo, matLeather));
        cushion.rotation.y = Math.PI * 0.5;
        cushion.position.set(-sx * (L.rCushionTube * 0.72), 0, 0);
        earcupOffset.add(cushion);

        const baffle = makeMesh(`earcup_driver_baffle_${side}`, baffleGeo, matFabric);
        baffle.rotation.z = -sx * Math.PI * 0.5;
        baffle.position.set(-sx * 0.006 * S, 0, 0);
        earcupOffset.add(baffle);

        const chSize = L.rCupZ * 0.62;
        mountSurfaceDecal(`earcup_channel_badge_${side}`, baffle, side === 'l' ? matDecalL : matDecalR, [chSize, chSize], {
            face: sx > 0 ? '-x' : '+x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: earcupOffset
        });

        if (side === 'l') {
            const usbcPort = makeMesh(
                'earcup_l_usbc_port',
                makeRecessedPanel(0.026 * S, 0.044 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.003 * S),
                matMetal
            );
            usbcPort.rotation.y = Math.PI;
            usbcPort.position.set(sx * (L.cupThick * 0.45), -L.rCupH * 0.64, -L.rCupZ * 0.62);
            earcupOffset.add(usbcPort);

            const ancBtn = makeMesh(
                'earcup_l_anc_button',
                makeRoundedBox(0.022 * S, 0.052 * S, 0.022 * S, 0.006 * S, 2, 2.5),
                matMetal
            );
            ancBtn.position.set(sx * (L.cupThick * 0.46), -L.rCupH * 0.34, -L.rCupZ * 0.84);
            earcupOffset.add(ancBtn);

            const powerLed = makeMesh(
                'earcup_l_power_led',
                makeRoundedBox(0.014 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4),
                matGlow,
                false
            );
            powerLed.position.set(sx * (L.cupThick * 0.48), -L.rCupH * 0.14, -L.rCupZ * 0.90);
            earcupOffset.add(powerLed);
        } else {
            const volDial = markNamedPart(makeMesh(
                'earcup_r_volume_dial',
                new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.026 * S, 16),
                matMetal
            ));
            volDial.rotation.x = Math.PI * 0.5;
            volDial.position.set(sx * (L.cupThick * 0.48), -L.rCupH * 0.38, -L.rCupZ * 0.84);
            earcupOffset.add(volDial);

            const playBtn = makeMesh(
                'earcup_r_play_button',
                makeRoundedBox(0.024 * S, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.5),
                matMetal
            );
            playBtn.position.set(sx * (L.cupThick * 0.46), -L.rCupH * 0.64, -L.rCupZ * 0.62);
            earcupOffset.add(playBtn);
        }
    }

    cupShellBaseGeo.dispose();
    bezelGeo.dispose();
    ledRingGeo.dispose();
    cushionGeo.dispose();
    touchCapGeo.dispose();
    glassCapGeo.dispose();
    baffleGeo.dispose();

    if (hasBoomMic && earcupLOffsetRef) {
        const micPivot = markNamedPart(mountPivotAtLocal('mic_boom_pivot', earcupLOffsetRef, [
            L.cupThick * 0.46, -L.rCupH * 0.56, L.rCupZ * 0.68
        ], {
            role: 'hinge_boom',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 18] }
        }));

        const jackCollar = makeMesh(
            'mic_jack_collar',
            new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.044 * S, 12),
            matMetal
        );
        jackCollar.rotation.x = Math.PI * 0.5;
        jackCollar.position.set(0, 0, 0.012 * S);
        micPivot.add(jackCollar);

        const boomPts = [
            [0, 0, 0.022 * S],
            [0.016 * S, -0.024 * S, 0.14 * S],
            [-0.028 * S, -0.042 * S, 0.28 * S],
            [-0.125 * S, -0.046 * S, 0.37 * S]
        ];
        const boomArm = markNamedPart(makeMesh(
            'mic_gooseneck_boom',
            makeTaperedTube(boomPts, [0.014 * S, 0.011 * S, 0.010 * S, 0.011 * S], 18, 10, {
                profile: 'round'
            }),
            matPlinth
        ));
        micPivot.add(boomArm);

        const micTipPos = boomPts[boomPts.length - 1];
        const micCapsule = makeMesh(
            'mic_condenser_capsule',
            makeRoundedBox(0.056 * S, 0.044 * S, 0.044 * S, 0.016 * S, 2, 2.6),
            matMetal
        );
        micCapsule.position.set(micTipPos[0] - 0.022 * S, micTipPos[1], micTipPos[2] + 0.008 * S);
        micPivot.add(micCapsule);

        const windscreen = makeMesh(
            'mic_foam_windscreen',
            makeRoundedBox(0.072 * S, 0.056 * S, 0.056 * S, 0.024 * S, 3, 2.6),
            matFabric
        );
        windscreen.position.set(micTipPos[0] - 0.044 * S, micTipPos[1], micTipPos[2] + 0.010 * S);
        micPivot.add(windscreen);

        const muteLed = makeMesh(
            'mic_mute_led_ring',
            new THREE.TorusGeometry(0.021 * S, 0.0045 * S, 8, 16),
            matGlow,
            false
        );
        muteLed.rotation.y = Math.PI * 0.5;
        muteLed.position.set(micTipPos[0] - 0.006 * S, micTipPos[1], micTipPos[2] + 0.008 * S);
        micPivot.add(muteLed);
    }

    addSocket('label_anchor', animGroup, [0, L.archTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_headphones_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
// Asset: kinetic_mobius_gyroscope | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped exhibition plinth + sculpted U-yoke + nested 2/3-axis machined gimbal rings + continuous half-twist Mobius ribbon + levitating magnetic core.
// Rig: handheld_showcase | Grounded bottom-center (auto-bottom) | Zeroed rest pose with pure-data idleMotion hints.

export const meta = {
    id: 'kinetic_mobius_gyroscope',
    name: 'Kinetic Mobius Gyroscope Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.68,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'kinetic_sculpture', 'orbital_icon'],
    sceneTags: ['abstract', 'sculpture', 'kinetic', 'mobius', 'gyroscope', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_brass',
            options: ['obsidian_brass', 'cobalt_titanium', 'ivory_rose_gold']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribbonWidth: { type: 'number', group: 'proportion', default: 0.085, min: 0.06, max: 0.115, step: 0.005 },
        gimbalRings: { type: 'integer', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasOrbitalNodes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian & Brass Hero',
            values: {
                colorway: 'obsidian_brass',
                accentColor: '',
                ribbonWidth: 0.085,
                gimbalRings: 2,
                hasOrbitalNodes: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Minimal Cobalt Gyro',
            values: {
                colorway: 'cobalt_titanium',
                accentColor: '',
                ribbonWidth: 0.065,
                gimbalRings: 2,
                hasOrbitalNodes: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Triple-Gimbal Gallery',
            values: {
                colorway: 'ivory_rose_gold',
                accentColor: '',
                ribbonWidth: 0.11,
                gimbalRings: 3,
                hasOrbitalNodes: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Nocturne Telemetry Orbit',
            values: {
                colorway: 'obsidian_brass',
                accentColor: '#00E5FF',
                ribbonWidth: 0.09,
                gimbalRings: 3,
                hasOrbitalNodes: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Clean Tri-Ring Precision',
            values: {
                colorway: 'cobalt_titanium',
                accentColor: '#FF9E2C',
                ribbonWidth: 0.10,
                gimbalRings: 3,
                hasOrbitalNodes: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'levitating_crystal_monolith',
        'parametric_torus_totem',
        'chrome_pendulum_wave',
        'holo_orrery_astrolabe'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, applyTexelUV, applyWarmVinylAO,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'cobalt_titanium', 'ivory_rose_gold'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribbonWidth = clamp(options.ribbonWidth, 0.06, 0.115, 0.085);
    const gimbalRings = clampInt(options.gimbalRings, 2, 3, 2);
    const hasOrbitalNodes = options.hasOrbitalNodes !== undefined ? Boolean(options.hasOrbitalNodes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribbonWidth, gimbalRings, hasOrbitalNodes, nightMode, scale: S });

    const PALETTES = {
        obsidian_brass: {
            ribbon: '#3E4652',
            metal: '#D4A24C',
            trimMetal: '#B8C4D0',
            plinth: '#232730',
            plinthCap: '#343B47',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        cobalt_titanium: {
            ribbon: '#2F6FD6',
            metal: '#C2CEDB',
            trimMetal: '#525964',
            plinth: '#1E242E',
            plinthCap: '#2F3744',
            glass: '#9FE3FF',
            glow: '#00E5FF'
        },
        ivory_rose_gold: {
            ribbon: '#ECE4D8',
            metal: '#D99B82',
            trimMetal: '#D4A24C',
            plinth: '#2E2826',
            plinthCap: '#463D39',
            glass: '#F7D9C8',
            glow: '#FF5C8A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const isTriple = gimbalRings >= 3;
    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.12 * S,
        plinthD: 0.62 * S,
        capW: 0.70 * S,
        capH: 0.044 * S,
        capD: 0.54 * S,
        footH: 0.024 * S,
        stemH: 0.16 * S,
        rMobius: 0.205 * S,
        mobiusW: ribbonWidth * S,
        mobiusT: 0.018 * S,
        rInner: 0.305 * S,
        rMid: (isTriple ? 0.365 : 0.335) * S,
        rOuter: (isTriple ? 0.430 : 0.415) * S,
        rYoke: (isTriple ? 0.495 : 0.480) * S,
        rCore: 0.072 * S,
        centerY: (0.024 + 0.12 + 0.044 + 0.14 + (isTriple ? 0.515 : 0.500)) * S
    });

    const matRibbon = makeMat('mat_mobius_ribbon', 'primary_surface', {
        color: pal.ribbon,
        roughness: 0.34,
        metalness: 0.42,
        hdrMetalness: 0.78,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_gyro_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrimMetal = makeMat('mat_gyro_trim_metal', 'metal_hardware', {
        color: pal.trimMetal,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matPlinth = makeMat('mat_gyro_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matPlinthCap = makeMat('mat_gyro_plinth_cap', 'stone_mineral', {
        color: pal.plinthCap,
        roughness: 0.62,
        metalness: 0.12,
        microKind: 'stone'
    });
    const matGlass = makeMat('mat_gyro_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gyro_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mobius_ribbon) matByName.mat_mobius_ribbon.color.set(p.ribbon);
        if (matByName.mat_gyro_metal) matByName.mat_gyro_metal.color.set(p.metal);
        if (matByName.mat_gyro_trim_metal) matByName.mat_gyro_trim_metal.color.set(p.trimMetal);
        if (matByName.mat_gyro_plinth) matByName.mat_gyro_plinth.color.set(p.plinth);
        if (matByName.mat_gyro_plinth_cap) matByName.mat_gyro_plinth_cap.color.set(p.plinthCap);
        if (matByName.mat_gyro_glass) matByName.mat_gyro_glass.color.set(p.glass);
        if (matByName.mat_gyro_glow) {
            matByName.mat_gyro_glow.color.set(g);
            setDayEmissive(matByName.mat_gyro_glow, g, 0.35);
            setNightEmissive(matByName.mat_gyro_glow, g, 1.45);
        }
    });

    // Parametric closed beveled-rectangle Möbius ribbon (seamless odd half-twist)
    const buildMobiusGeo = (radius, width, thick, halfTwists, segU) => {
        const hw = width * 0.5;
        const ht = thick * 0.5;
        const bev = Math.min(hw, ht) * 0.36;
        const prof = [
            [hw, ht - bev],
            [hw - bev, ht],
            [-hw + bev, ht],
            [-hw, ht - bev],
            [-hw, -ht + bev],
            [-hw + bev, -ht],
            [hw - bev, -ht],
            [hw, -ht + bev]
        ];
        const profNorm = [
            [0.92, 0.39],
            [0.39, 0.92],
            [-0.39, 0.92],
            [-0.92, 0.39],
            [-0.92, -0.39],
            [-0.39, -0.92],
            [0.39, -0.92],
            [0.92, -0.39]
        ];
        const P = prof.length;
        const positions = [];
        const normals = [];
        const uvs = [];
        const indices = [];

        for (let i = 0; i <= segU; i++) {
            const frac = i / segU;
            const u = frac * Math.PI * 2;
            const cu = Math.cos(u);
            const su = Math.sin(u);
            const phi = 0.5 * halfTwists * u;
            const cp = Math.cos(phi);
            const sp = Math.sin(phi);

            const cx = radius * cu;
            const cy = radius * su;
            const ewX = cp * cu;
            const ewY = cp * su;
            const ewZ = sp;
            const etX = -sp * cu;
            const etY = -sp * su;
            const etZ = cp;

            for (let k = 0; k <= P; k++) {
                const idx = k % P;
                const px = prof[idx][0];
                const py = prof[idx][1];
                const pnx = profNorm[idx][0];
                const pny = profNorm[idx][1];

                positions.push(
                    cx + px * ewX + py * etX,
                    cy + px * ewY + py * etY,
                    px * ewZ + py * etZ
                );
                const nx = pnx * ewX + pny * etX;
                const ny = pnx * ewY + pny * etY;
                const nz = pnx * ewZ + pny * etZ;
                const nl = Math.hypot(nx, ny, nz) || 1;
                normals.push(nx / nl, ny / nl, nz / nl);
                uvs.push(frac * 4, k / P);
            }
        }

        const stride = P + 1;
        for (let i = 0; i < segU; i++) {
            for (let k = 0; k < P; k++) {
                const a = i * stride + k;
                const b = (i + 1) * stride + k;
                const c = (i + 1) * stride + (k + 1);
                const d = i * stride + (k + 1);
                indices.push(a, b, c, a, c, d);
            }
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        applyTexelUV(geo, 256, 0);
        applyWarmVinylAO(geo, 0.84, 1.04, true, 'y');
        return geo;
    };

    // Parametric machined beveled ring in XY plane
    const buildMachinedRingGeo = (radius, radialW, axialT, segU) => buildMobiusGeo(radius, radialW, axialT, 0, segU);

    // 1. Grounded Exhibition Plinth & Feet
    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'sculpture_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.55),
        matPlinth
    ));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthBase);

    const plinthTopY = L.footH + L.plinthH - 0.004 * S;
    const plinthCap = markNamedPart(makeMesh(
        'sculpture_plinth_cap',
        makeRoundedBox(L.capW, L.capH, L.capD, 0.014 * S, 2, 2.55),
        matPlinthCap
    ));
    plinthCap.position.set(0, plinthTopY + L.capH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthCap);

    // Front Exhibition Plaque (mounted flush on plinth +Z face, zero burial)
    const plaqueBezel = markNamedPart(makeMesh(
        'plinth_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_gyro_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        ctx2d.arc(64, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.ellipse(64, h * 0.5, 40, 16, 0.45, 0, Math.PI * 2);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 3;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MOBIUS GYRO', 124, h * 0.46, w - 148);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('KINETIC SERIES // 01', 124, h * 0.76, w - 148);
    }, {
        width: 512,
        height: 144,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.295 * S, 0.064 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear Calibration Vent Plate & Hardware (Back 3/4 Polish)
    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(0.36 * S, 0.072 * S, 0.028 * S, 0.020 * S, 0.016 * S, 0.005 * S),
        matTrimMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearVent);

    const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 8);
    for (const sx of [-1, 1]) {
        const rearStud = makeMesh(`plinth_rear_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matMetal);
        rearStud.rotation.x = Math.PI * 0.5;
        rearStud.position.set(sx * 0.24 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearStud);
    }
    studGeo.dispose();

    // 2. Top Bearing Collar, Radial Index Pins & Pedestal Column
    const capTopY = plinthTopY + L.capH - 0.006 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.21 * S, 0],
        [0.21 * S, 0.016 * S],
        [0.185 * S, 0.032 * S],
        [0.14 * S, 0.032 * S],
        [0.125 * S, 0.048 * S],
        [0, 0.048 * S]
    ], lodSeg(24, 14));
    const bearingCollar = markNamedPart(makeMesh('pedestal_bearing_collar', collarGeo, matMetal));
    bearingCollar.position.set(0, capTopY - 0.006 * S, 0);
    animGroup.add(bearingCollar);

    const indexPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.016 * S, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pin = makeMesh(`collar_index_pin_${i}`, indexPinGeo, matTrimMetal);
        pin.position.set(Math.cos(a) * 0.165 * S, capTopY + 0.028 * S, Math.sin(a) * 0.165 * S);
        animGroup.add(pin);
    }
    indexPinGeo.dispose();

    const stemBaseY = capTopY + 0.034 * S;
    const stemTopY = L.centerY - L.rYoke + 0.018 * S;
    const stemSpan = Math.max(0.08 * S, stemTopY - stemBaseY);
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.072 * S, stemSpan * 0.25],
        [0.058 * S, stemSpan * 0.65],
        [0.082 * S, stemSpan * 0.92],
        [0.092 * S, stemSpan],
        [0, stemSpan]
    ], lodSeg(20, 12));
    const pedestalStem = markNamedPart(makeMesh('pedestal_column', stemGeo, matTrimMetal));
    pedestalStem.position.set(0, stemBaseY, 0);
    animGroup.add(pedestalStem);

    // 3. Sculpted U-Yoke Cradle Arms & Trunnion Bearing Housings
    const yokeBottomY = stemTopY - 0.016 * S;
    const yokeCapGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.022 * S],
        [0.024 * S, 0.034 * S],
        [0, 0.034 * S]
    ], lodSeg(14, 10));

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const armPts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = -Math.PI * 0.5 + t * Math.PI * 0.5;
            const px = sx * Math.cos(ang) * L.rYoke;
            const py = L.centerY + Math.sin(ang) * (L.centerY - yokeBottomY);
            armPts.push([px, py, 0]);
        }
        const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.026 * S, 0.022 * S], lodSeg(18, 12), 8, {
            profile: 'strap',
            aspect: 0.45,
            widthHint: [0, 0, 1]
        });
        const yokeArm = markNamedPart(makeMesh(`yoke_cradle_arm_${sideTag}`, armGeo, matMetal));
        animGroup.add(yokeArm);

        const bearingHousing = makeMesh(`yoke_trunnion_housing_${sideTag}`, yokeCapGeo, matTrimMetal);
        bearingHousing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bearingHousing.position.set(sx * (L.rYoke - 0.012 * S), L.centerY, 0);
        animGroup.add(bearingHousing);

        // Axle pin bridging yoke housing into Outer Gimbal Ring (zero floating gap)
        makeStrutBetween(
            `yoke_axle_pin_${sideTag}`,
            [sx * (L.rYoke + 0.008 * S), L.centerY, 0],
            [sx * (L.rOuter - 0.006 * S), L.centerY, 0],
            0.012 * S,
            matMetal,
            { radialSeg: 8, parent: animGroup }
        );
    }
    yokeCapGeo.dispose();

    // Macro Asymmetry: Horological Vernier Calibration Arc & Dial on +X Yoke Arm
    if (hasOrbitalNodes) {
        const vernierPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const ang = -0.35 + t * 0.95;
            vernierPts.push([
                Math.cos(ang) * (L.rYoke + 0.042 * S),
                L.centerY + Math.sin(ang) * (L.rYoke + 0.042 * S),
                0
            ]);
        }
        const vernierArc = markNamedPart(makeMesh(
            'yoke_vernier_arc',
            makeTaperedTube(vernierPts, 0.011 * S, 12, 6, { profile: 'rect', widthHint: [0, 0, 1] }),
            matTrimMetal
        ));
        animGroup.add(vernierArc);

        makeStrutBetween(
            'yoke_vernier_strut_bot',
            [L.rYoke * 0.96, L.centerY - 0.14 * S, 0],
            [Math.cos(-0.28) * (L.rYoke + 0.042 * S), L.centerY + Math.sin(-0.28) * (L.rYoke + 0.042 * S), 0],
            0.008 * S,
            matMetal,
            { radialSeg: 6, parent: animGroup }
        );

        const dialHousing = makeMesh(
            'yoke_vernier_dial_housing',
            makeLatheProfile([
                [0, -0.012 * S],
                [0.044 * S, -0.012 * S],
                [0.044 * S, 0.012 * S],
                [0.038 * S, 0.016 * S],
                [0, 0.016 * S]
            ], 16),
            matMetal
        );
        dialHousing.rotation.x = Math.PI * 0.5;
        dialHousing.position.set(L.rYoke + 0.036 * S, L.centerY + 0.055 * S, 0.010 * S);
        animGroup.add(dialHousing);

        const matDial = makeCanvasDecal('mat_vernier_dial_decal', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.46;
            ctx2d.fillStyle = '#151A22';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.stroke();
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
                ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#C8D2DC';
                ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
                ctx2d.stroke();
            }
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.stroke();
        }, {
            size: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('yoke_vernier_dial_face', dialHousing, matDial, [0.068 * S, 0.068 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // 4. Articulated Nested Gimbal Rings (Zeroed Rest Pose + idleMotion Hints)
    const ringSeg = lodSeg(48, 28);
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, 0] });

    const outerRingMesh = markNamedPart(makeMesh(
        'gimbal_ring_outer',
        buildMachinedRingGeo(L.rOuter, 0.034 * S, 0.022 * S, ringSeg),
        matMetal
    ));
    ring1Offset.add(outerRingMesh);

    const ringStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const st = makeMesh(`ring_1_index_stud_${i}`, ringStudGeo, matTrimMetal);
        st.position.set(Math.cos(a) * (L.rOuter + 0.016 * S), Math.sin(a) * (L.rOuter + 0.016 * S), 0);
        ring1Offset.add(st);
    }

    // Trunnion pins bridging Outer Ring (ring1Offset) to Middle Ring along Y
    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `ring_1_to_2_pin_${sy > 0 ? 't' : 'b'}`,
            [0, sy * (L.rOuter + 0.004 * S), 0],
            [0, sy * (L.rMid - 0.006 * S), 0],
            0.010 * S,
            matTrimMetal,
            { radialSeg: 8, parent: ring1Offset }
        );
    }

    // Middle Gimbal Ring (spins around Y inside ring1Offset)
    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', ring1Offset, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [0, 0.42, 0] });

    const midRingMesh = markNamedPart(makeMesh(
        'gimbal_ring_middle',
        buildMachinedRingGeo(L.rMid, 0.028 * S, 0.020 * S, ringSeg),
        matTrimMetal
    ));
    ring2Offset.add(midRingMesh);

    // Subtle localized emissive markers on Middle Ring (<= 10% surface accent)
    const pipGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pip = makeMesh(`ring_2_glow_pip_${i}`, pipGeo, matGlow, false);
        pip.position.set(Math.cos(a) * L.rMid, Math.sin(a) * L.rMid, 0);
        pip.rotation.z = a;
        ring2Offset.add(pip);
    }
    pipGeo.dispose();

    // Optional Orbital Counterweight Satellites on Outer & Middle Rings
    if (hasOrbitalNodes) {
        const orbGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
        const orbCollarGeo = buildMachinedRingGeo(0.032 * S, 0.008 * S, 0.008 * S, 18);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const ang = sx > 0 ? Math.PI * 0.25 : -Math.PI * 0.75;
            const rSat = L.rOuter + 0.056 * S;
            const px = Math.cos(ang) * rSat;
            const py = Math.sin(ang) * rSat;
            makeStrutBetween(
                `orbital_node_strut_${side}`,
                [Math.cos(ang) * (L.rOuter + 0.008 * S), Math.sin(ang) * (L.rOuter + 0.008 * S), 0],
                [px, py, 0],
                0.007 * S,
                matTrimMetal,
                { radialSeg: 6, parent: ring1Offset }
            );
            const satOrb = markNamedPart(makeMesh(`orbital_node_sphere_${side}`, orbGeo, matRibbon));
            satOrb.position.set(px, py, 0);
            const satCollar = makeMesh(`orbital_node_collar_${side}`, orbCollarGeo, matMetal);
            satCollar.position.set(px, py, 0);
            satCollar.rotation.set(0.6, 0.4, ang);
            ring1Offset.add(satOrb, satCollar);
        }
        orbGeo.dispose();
        orbCollarGeo.dispose();
    }

    // Optional 3rd Inner Gimbal Ring
    let mobiusHost = ring2Offset;
    let mobiusParentRadius = L.rMid;

    if (isTriple) {
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `ring_2_to_3_pin_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.rMid + 0.004 * S), 0, 0],
                [sx * (L.rInner - 0.006 * S), 0, 0],
                0.009 * S,
                matMetal,
                { radialSeg: 8, parent: ring2Offset }
            );
        }
        const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', ring2Offset, [0, 0, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring3Offset = makeOffsetGroup(ring3Pivot, 'ring_3_offset', { rot: [-0.36, 0, 0] });
        const innerRingMesh = markNamedPart(makeMesh(
            'gimbal_ring_inner',
            buildMachinedRingGeo(L.rInner, 0.022 * S, 0.016 * S, ringSeg),
            matMetal
        ));
        ring3Offset.add(innerRingMesh);

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const st = makeMesh(`ring_3_stud_${i}`, ringStudGeo, matTrimMetal);
            st.position.set(Math.cos(a) * L.rInner, Math.sin(a) * L.rInner, 0.009 * S);
            ring3Offset.add(st);
        }

        mobiusHost = ring3Offset;
        mobiusParentRadius = L.rInner;
    }
    ringStudGeo.dispose();

    // 5. Hero Kinetic Mobius Ribbon Sculpture (Continuous 180-deg Half-Twist)
    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `mobius_spindle_${sy > 0 ? 't' : 'b'}`,
            [0, sy * (mobiusParentRadius + 0.004 * S), 0],
            [0, sy * (L.rMobius - 0.004 * S), 0],
            0.008 * S,
            matMetal,
            { radialSeg: 8, parent: mobiusHost }
        );
    }

    const mobiusPivot = markNamedPart(mountPivotAtLocal('mobius_pivot', mobiusHost, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mobiusOffset = makeOffsetGroup(mobiusPivot, 'mobius_offset', { rot: [0, 0.28, 0.14] });

    const mobiusSeg = lodSeg(64, 36);
    const mobiusRibbon = markNamedPart(makeMesh(
        'mobius_ribbon_body',
        buildMobiusGeo(L.rMobius, L.mobiusW, L.mobiusT, 1, mobiusSeg),
        matRibbon
    ));
    mobiusOffset.add(mobiusRibbon);

    // Continuous luminous topological edge vein tracing the single-sided Mobius boundary
    const veinPts = [];
    const veinSeg = lodSeg(64, 32);
    for (let i = 0; i < veinSeg; i++) {
        const u = (i / veinSeg) * Math.PI * 4;
        const cu = Math.cos(u);
        const su = Math.sin(u);
        const phi = 0.5 * u;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const edgeOffset = L.mobiusW * 0.5 + 0.003 * S;
        veinPts.push([
            L.rMobius * cu + edgeOffset * cp * cu,
            L.rMobius * su + edgeOffset * cp * su,
            edgeOffset * sp
        ]);
    }
    const mobiusEdgeVein = makeMesh(
        'mobius_edge_vein',
        makeTaperedTube(veinPts, 0.0045 * S, veinSeg, 6, { closed: true }),
        matGlow,
        false
    );
    mobiusOffset.add(mobiusEdgeVein);

    // 6. Central Levitating Magnetic Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mobiusOffset, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.0 }
    }));

    const coreGem = markNamedPart(makeMesh(
        'core_energy_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const coreLens = markNamedPart(makeMesh(
        'core_optical_lens_ring',
        buildMachinedRingGeo(L.rCore * 1.38, 0.016 * S, 0.012 * S, lodSeg(28, 16)),
        matGlass,
        false
    ));
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.userData.allowFloat = true;
    corePivot.add(coreLens);

    const coreCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.44, 0],
        [L.rCore * 0.24, 0.022 * S],
        [0, 0.026 * S]
    ], 12);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`core_polar_cap_${sy > 0 ? 't' : 'b'}`, coreCapGeo, matMetal);
        cap.position.set(0, sy * (L.rCore * 0.88), 0);
        if (sy < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    coreCapGeo.dispose();

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.centerY + L.rYoke + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(plinthBase, { name: 'col_gyro_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_gyro_sculpture', type: 'box', parentNode: animGroup, layer: 'prop' });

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
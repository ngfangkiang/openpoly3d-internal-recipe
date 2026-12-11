// Asset: hospital_privacy_screen | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Tri-fold / bi-fold rolling clinical privacy partition with pleated antibacterial curtains,
// articulated barrel-hinge wings, locking hospital casters, chart caddy, and ward status signage.

export const meta = {
    id: 'hospital_privacy_screen',
    name: 'Hospital Privacy Screen',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['privacy_partition', 'foldable_wings', 'rolling_casters', 'chart_holder'],
    sceneTags: ['hospital', 'clinic', 'medical', 'screen', 'partition', 'curtain', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'pediatric_sky', 'sterile_sand'] },
        panelWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.04 },
        panelCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        hasChartPocket: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Mint Tri-Fold',
            values: { colorway: 'clinical_mint', panelWidth: 0.62, panelCount: '3', hasChartPocket: true, foldAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bi-Fold Screen',
            values: { colorway: 'sterile_sand', panelWidth: 0.50, panelCount: '2', hasChartPocket: false, foldAmount: 0.15, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Ward Partition',
            values: { colorway: 'pediatric_sky', panelWidth: 0.76, panelCount: '3', hasChartPocket: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ward Folded',
            values: { colorway: 'clinical_mint', panelWidth: 0.62, panelCount: '3', hasChartPocket: true, foldAmount: 0.75, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Pediatric Dual Wing',
            values: { colorway: 'pediatric_sky', panelWidth: 0.58, panelCount: '2', hasChartPocket: true, foldAmount: 0.55, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medical_iv_stand', 'hospital_bedside_cabinet', 'clinic_examination_bed', 'mobile_crash_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'pediatric_sky', 'sterile_sand'], 'clinical_mint');
    const panelWidth = clamp(options.panelWidth, 0.50, 0.76, 0.62);
    const panelCount = pick(String(options.panelCount ?? '3'), ['2', '3'], '3');
    const hasChartPocket = options.hasChartPocket !== undefined ? Boolean(options.hasChartPocket) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, panelWidth, panelCount, hasChartPocket, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: {
            curtain: '#8FD6C8', header: '#DCEEE9', frame: '#F2F6F9',
            steel: '#C4CFD8', rubber: '#323942', accent: '#2E9E8B',
            brake: '#D84A58', clip: '#4A5D6E', led: '#00E5FF', floorLed: '#FF9E2C'
        },
        pediatric_sky: {
            curtain: '#8CC4EE', header: '#E4F1FB', frame: '#F7FAFC',
            steel: '#C6D1DC', rubber: '#353C47', accent: '#2F6FD6',
            brake: '#E0565B', clip: '#3E536B', led: '#38D9FF', floorLed: '#FFD166'
        },
        sterile_sand: {
            curtain: '#DDD0B8', header: '#F2ECE1', frame: '#ECEEF0',
            steel: '#B8C4D0', rubber: '#3A3E44', accent: '#6B8E78',
            brake: '#C94B4B', clip: '#5B5347', led: '#4CE0B3', floorLed: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const isThreePanel = panelCount === '3';
    const sm = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        S,
        isThreePanel: isThreePanel ? 1 : 0,
        hasChartPocket: hasChartPocket ? 1 : 0,
        panelW: panelWidth * S,
        screenH: 1.72 * S,
        rWheel: 0.032 * S,
        rTube: 0.017 * S,
        rHinge: 0.015 * S,
        rGrommet: 0.022 * S,
        baseBarY: 0.115 * S,
        curtainBotY: 0.30 * S,
        curtainTopY: 1.63 * S,
        hingeGap: 0.044 * S,
        hingeLowY: 0.44 * S,
        hingeHighY: 1.48 * S,
        footDepth: 0.34 * S,
        railMidY: 1.06 * S,
        rearRailY: 1.18 * S,
        centerX: isThreePanel ? 0 : -(panelWidth * 0.5 + 0.022) * S,
        foldRad: foldAmount * (Math.PI * 0.48)
    });

    const matCurtain = makeMat('mat_screen_curtain', 'cloth_accent', {
        color: pal.curtain, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matHeader = makeMat('mat_screen_header', 'secondary_trim', {
        color: pal.header, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'cloth', normalScale: 0.30
    });
    const matFrame = makeMat('mat_screen_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.12,
        clearcoat: 0.22, clearcoatRoughness: 0.28, weathering: 'none'
    });
    const matSteel = makeMat('mat_screen_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_screen_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_screen_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.04, clearcoat: 0.18
    });
    const matBrake = makeMat('mat_screen_brake', 'secondary_trim', {
        color: pal.brake, roughness: 0.42, metalness: 0.04
    });
    const matPaper = makeMat('mat_chart_paper', 'primary_surface', {
        color: '#F8FAFC', roughness: 0.80, metalness: 0.0
    });
    const matBottle = makeMat('mat_sanitizer_bottle', 'glass_clear', {
        color: '#D8F3F8', roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matLed = makeMat('mat_ward_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.05,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.65
    });
    const matFloorLed = makeMat('mat_floor_guide_led', 'emissive_core', {
        color: pal.floorLed, roughness: 0.14, metalness: 0.05,
        emissive: pal.floorLed, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.floorLed, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.floorLed, nightEmissiveIntensity: 1.35
    });

    const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2E9E8B';
        ctx.fillRect(0, 0, w * 0.22, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.088, h * 0.22, w * 0.044, h * 0.56);
        ctx.fillRect(w * 0.048, h * 0.41, w * 0.124, h * 0.18);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('WARD PRIVACY', w * 0.26, h * 0.48, w * 0.70);
        ctx.fillStyle = '#475569';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('CLINICAL CARE UNIT · B-04', w * 0.26, h * 0.78, w * 0.70);
    }, { width: 512, height: 128, roughness: 0.36, transparent: false });

    const matChartDecal = makeCanvasDecal('mat_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FAFBFD';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(24, 24, w - 48, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PATIENT VITALS LOG', 40, 62, w - 80);
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(32, 148);
        ctx.lineTo(110, 148);
        ctx.lineTo(132, 108);
        ctx.lineTo(156, 184);
        ctx.lineTo(182, 128);
        ctx.lineTo(206, 148);
        ctx.lineTo(w - 32, 148);
        ctx.stroke();
        ctx.fillStyle = '#CBD5E1';
        for (let r = 0; r < 6; r++) {
            const ry = 216 + r * 42;
            ctx.fillRect(36, ry, 28, 22);
            ctx.fillRect(80, ry + 4, w - 120, 14);
        }
    }, { width: 384, height: 512, roughness: 0.72, transparent: false });

    const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MED-ASSET #402-B', w * 0.5, 62, w - 48);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#334155';
        ctx.fillText('ANTIBACTERIAL · SANITIZED', w * 0.5, 104, w - 48);
        ctx.fillStyle = '#0F172A';
        for (let i = 0; i < 20; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(46 + i * 21, 130, bw, 44);
        }
    }, { width: 512, height: 192, roughness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        if (matByName.mat_screen_curtain) matByName.mat_screen_curtain.color.set(p.curtain);
        if (matByName.mat_screen_header) matByName.mat_screen_header.color.set(p.header);
        if (matByName.mat_screen_frame) matByName.mat_screen_frame.color.set(p.frame);
        if (matByName.mat_screen_steel) matByName.mat_screen_steel.color.set(p.steel);
        if (matByName.mat_screen_accent) matByName.mat_screen_accent.color.set(p.accent);
        if (matByName.mat_screen_brake) matByName.mat_screen_brake.color.set(p.brake);
        if (matByName.mat_ward_led) {
            matByName.mat_ward_led.color.set(p.led);
            setDayEmissive(matByName.mat_ward_led, p.led, 0.30);
            setNightEmissive(matByName.mat_ward_led, p.led, 1.65);
        }
        if (matByName.mat_floor_guide_led) {
            matByName.mat_floor_guide_led.color.set(p.floorLed);
            setDayEmissive(matByName.mat_floor_guide_led, p.floorLed, 0.15);
            setNightEmissive(matByName.mat_floor_guide_led, p.floorLed, 1.35);
        }
    });

    const wheelGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rWheel * 0.85, -0.015 * S], [L.rWheel, -0.010 * S],
        [L.rWheel, 0.010 * S], [L.rWheel * 0.85, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const hubGeo = makeLatheProfile([
        [0, -0.017 * S], [L.rWheel * 0.44, -0.017 * S], [L.rWheel * 0.44, 0.017 * S], [0, 0.017 * S]
    ], 10);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, 0.022 * S], [0.013 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0045 * S, 6, 12);
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rHinge, -0.032 * S], [L.rHinge * 1.12, -0.024 * S],
        [L.rHinge, -0.004 * S], [L.rHinge * 1.14, 0], [L.rHinge, 0.004 * S],
        [L.rHinge * 1.12, 0.024 * S], [L.rHinge, 0.032 * S], [0, 0.032 * S]
    ], 10);

    function buildCasterFoot(prefix, parent, localX, hasFootBar) {
        const footGrp = makeGroup(`${prefix}_caster_grp`);
        footGrp.position.set(localX, 0, 0);
        parent.add(footGrp);

        if (hasFootBar) {
            const bar = makeMesh(
                `${prefix}_foot_bar`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, L.footDepth, 0.010 * S, 2, sm)),
                matFrame
            );
            bar.position.set(0, L.baseBarY - 0.024 * S, 0);
            footGrp.add(bar);

            for (const sz of [-1, 1]) {
                const tag = sz > 0 ? 'f' : 'b';
                const cap = makeMesh(
                    `${prefix}_bumper_${tag}`,
                    makeRoundedBox(0.046 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, sm),
                    matRubber
                );
                cap.position.set(0, L.baseBarY - 0.024 * S, sz * (L.footDepth * 0.5 - 0.004 * S));
                footGrp.add(cap);

                const wz = sz * (L.footDepth * 0.5 - 0.048 * S);
                const stem = makeMesh(`${prefix}_stem_${tag}`, stemGeo, matSteel);
                stem.position.set(0, L.rWheel + 0.014 * S, wz);
                const fork = makeMesh(
                    `${prefix}_fork_${tag}`,
                    makeRoundedBox(0.038 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, sm),
                    matSteel
                );
                fork.position.set(0, L.rWheel + 0.018 * S, wz);
                const wheel = makeMesh(`${prefix}_wheel_${tag}`, wheelGeo, matRubber);
                wheel.rotation.z = Math.PI * 0.5;
                wheel.position.set(0, L.rWheel, wz);
                const hub = makeMesh(`${prefix}_hub_${tag}`, hubGeo, matSteel);
                hub.rotation.z = Math.PI * 0.5;
                hub.position.set(0, L.rWheel, wz);
                footGrp.add(stem, fork, wheel, hub);

                if (sz > 0) {
                    const brake = makeMesh(
                        `${prefix}_brake_${tag}`,
                        makeRoundedBox(0.026 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, sm),
                        matBrake
                    );
                    brake.position.set(0, L.rWheel + 0.024 * S, wz + 0.026 * S);
                    brake.rotation.x = 0.24;
                    footGrp.add(brake);
                }
            }
        }
    }

    function buildScreenPanel(prefix, parent, localCenterX, opts = {}) {
        const panelGrp = makeGroup(`${prefix}_panel_grp`);
        panelGrp.position.set(localCenterX, 0, 0);
        parent.add(panelGrp);

        const halfW = L.panelW * 0.5 - L.rTube;
        const topY = L.screenH - L.rTube;
        const botY = L.baseBarY;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `${prefix}_post_${sideTag}`,
                [sx * halfW, botY - 0.015 * S, 0],
                [sx * halfW, topY, 0],
                L.rTube, matFrame, { parent: panelGrp, embed: 0.008 * S, radialSeg: 10 }
            );
            const topCap = makeMesh(
                `${prefix}_corner_cap_${sideTag}`,
                makeRoundedBox(L.rTube * 2.5, L.rTube * 2.5, L.rTube * 2.5, L.rTube * 0.9, 2, sm),
                matSteel
            );
            topCap.position.set(sx * halfW, topY, 0);
            panelGrp.add(topCap);
        }

        makeStrutBetween(
            `${prefix}_top_rail`,
            [-halfW, topY, 0], [halfW, topY, 0],
            L.rTube * 0.96, matFrame, { parent: panelGrp, embed: 0.012 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `${prefix}_curtain_rod`,
            [-halfW, L.curtainTopY + 0.012 * S, 0], [halfW, L.curtainTopY + 0.012 * S, 0],
            L.rTube * 0.62, matSteel, { parent: panelGrp, embed: 0.012 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `${prefix}_lower_rail`,
            [-halfW, L.curtainBotY - 0.026 * S, 0], [halfW, L.curtainBotY - 0.026 * S, 0],
            L.rTube * 0.72, matFrame, { parent: panelGrp, embed: 0.012 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `${prefix}_base_bar`,
            [-halfW, botY, 0], [halfW, botY, 0],
            L.rTube * 1.05, matFrame, { parent: panelGrp, embed: 0.012 * S, radialSeg: 10 }
        );

        const curtainW = L.panelW - L.rTube * 4.2;
        const headerH = 0.22 * S;
        const mainH = (L.curtainTopY - L.curtainBotY) - headerH;
        const mainCenterY = L.curtainBotY + mainH * 0.5;
        const headerCenterY = L.curtainTopY - headerH * 0.5;

        const curtainMesh = markNamedPart(makeMesh(
            `${prefix}_curtain`,
            makeSubdividedSheet(curtainW, mainH, 0.014 * S, {
                segX: 16, segY: 6, pleatAmp: 0.014 * S, pleatCount: 6, centered: true
            }),
            matCurtain
        ));
        curtainMesh.position.set(0, mainCenterY, 0);
        panelGrp.add(curtainMesh);

        const headerMesh = makeMesh(
            `${prefix}_curtain_header`,
            makeSubdividedSheet(curtainW, headerH + 0.012 * S, 0.012 * S, {
                segX: 14, segY: 3, pleatAmp: 0.010 * S, pleatCount: 6, centered: true
            }),
            matHeader
        );
        headerMesh.position.set(0, headerCenterY, 0);
        panelGrp.add(headerMesh);

        const hemBand = makeMesh(
            `${prefix}_hem_band`,
            makeRoundedBox(curtainW + 0.008 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, sm),
            matAccent
        );
        hemBand.position.set(0, L.curtainBotY + 0.008 * S, 0);
        panelGrp.add(hemBand);

        const ringCount = 5;
        for (let i = 0; i < ringCount; i++) {
            const u = (i + 0.5) / ringCount - 0.5;
            const gx = u * (curtainW - 0.04 * S);
            const ring = makeMesh(`${prefix}_grommet_${i + 1}`, grommetGeo, matSteel);
            ring.rotation.y = Math.PI * 0.5;
            ring.position.set(gx, L.curtainTopY + 0.006 * S, 0);
            panelGrp.add(ring);
        }

        if (opts.casterLeft) buildCasterFoot(`${prefix}_l`, panelGrp, halfW, true);
        if (opts.casterRight) buildCasterFoot(`${prefix}_r`, panelGrp, -halfW, true);

        if (opts.grabHandleSide) {
            const hs = opts.grabHandleSide === 'l' ? 1 : -1;
            const hx = hs * (halfW + L.rTube * 0.5);
            const handlePts = [
                [hx - hs * 0.012 * S, 1.16 * S, 0],
                [hx + hs * 0.042 * S, 1.14 * S, 0],
                [hx + hs * 0.048 * S, 1.02 * S, 0],
                [hx + hs * 0.042 * S, 0.90 * S, 0],
                [hx - hs * 0.012 * S, 0.88 * S, 0]
            ];
            const handleMesh = makeMesh(
                `${prefix}_grab_handle`,
                makeTaperedTube(handlePts, 0.011 * S, 12, 8, { capEnds: true }),
                matRubber
            );
            panelGrp.add(handleMesh);
        }

        return panelGrp;
    }

    function buildBarrelHinges(prefix, parent, hingeX, wingSideSign) {
        for (const [idx, hy] of [L.hingeLowY, L.hingeHighY].entries()) {
            const barrel = makeMesh(`${prefix}_hinge_${idx + 1}`, hingeBarrelGeo, matSteel);
            barrel.position.set(hingeX, hy, 0);
            parent.add(barrel);

            const leafA = makeMesh(
                `${prefix}_hinge_strap_a_${idx + 1}`,
                makeRoundedBox(L.hingeGap * 0.72, 0.026 * S, 0.026 * S, 0.006 * S, 1, sm),
                matSteel
            );
            leafA.position.set(hingeX - wingSideSign * L.hingeGap * 0.34, hy + 0.012 * S, 0);
            const leafB = makeMesh(
                `${prefix}_hinge_strap_b_${idx + 1}`,
                makeRoundedBox(L.hingeGap * 0.72, 0.026 * S, 0.026 * S, 0.006 * S, 1, sm),
                matSteel
            );
            leafB.position.set(hingeX + wingSideSign * L.hingeGap * 0.34, hy - 0.012 * S, 0);
            parent.add(leafA, leafB);
        }
    }

    // ---- 1. Center Hero Panel (Anchored on animGroup) ----
    const centerPanel = buildScreenPanel('center', animGroup, L.centerX, {
        casterLeft: true,
        casterRight: true,
        grabHandleSide: isThreePanel ? null : 'r'
    });

    // Top Clinical Signage Header & Localized Night Ward LED
    const signHousing = markNamedPart(makeMesh(
        'ward_sign_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.72, 0.105 * S, 0.044 * S, 0.012 * S, 2, sm)),
        matFrame
    ));
    signHousing.position.set(0, L.screenH + 0.032 * S, 0);
    centerPanel.add(signHousing);

    mountSurfaceDecal('ward_sign_front_decal', signHousing, matSignDecal, [L.panelW * 0.64, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const statusLed = makeMesh(
        'ward_status_led',
        makeRoundedBox(L.panelW * 0.44, 0.012 * S, 0.016 * S, 0.004 * S, 1, sm),
        matLed, false
    );
    statusLed.position.set(0, L.screenH + 0.088 * S, 0);
    centerPanel.add(statusLed);

    const floorGuideBar = makeMesh(
        'floor_guide_housing',
        makeRoundedBox(L.panelW * 0.36, 0.018 * S, 0.026 * S, 0.006 * S, 1, sm),
        matSteel
    );
    floorGuideBar.position.set(0, L.baseBarY - 0.020 * S, 0.014 * S);
    const floorGuideLed = makeMesh(
        'floor_guide_led',
        makeRoundedBox(L.panelW * 0.28, 0.008 * S, 0.012 * S, 0.003 * S, 1, sm),
        matFloorLed, false
    );
    floorGuideLed.position.set(0, L.baseBarY - 0.028 * S, 0.022 * S);
    centerPanel.add(floorGuideBar, floorGuideLed);

    // Rear Utility Rail, J-Hooks & Asset Inspection Plate (-Z Face Polish)
    const centerHalfW = L.panelW * 0.5 - L.rTube;
    makeStrutBetween(
        'rear_utility_rail',
        [-centerHalfW, L.rearRailY, -0.038 * S], [centerHalfW, L.rearRailY, -0.038 * S],
        0.009 * S, matSteel, { parent: centerPanel, embed: 0.010 * S, radialSeg: 8 }
    );
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rear_rail_standoff_${sx > 0 ? 'l' : 'r'}`,
            [sx * centerHalfW, L.rearRailY, 0], [sx * centerHalfW, L.rearRailY, -0.038 * S],
            0.010 * S, matSteel, { parent: centerPanel, embed: 0.010 * S, radialSeg: 8 }
        );
    }
    for (let h = 0; h < 3; h++) {
        const hx = (h - 1) * (L.panelW * 0.24);
        const hookPts = [
            [hx, L.rearRailY + 0.010 * S, -0.038 * S],
            [hx, L.rearRailY - 0.034 * S, -0.044 * S],
            [hx, L.rearRailY - 0.056 * S, -0.068 * S],
            [hx, L.rearRailY - 0.036 * S, -0.080 * S]
        ];
        const hook = makeMesh(
            `rear_j_hook_${h + 1}`,
            makeTaperedTube(hookPts, 0.006 * S, 10, 6, { capEnds: true }),
            matSteel
        );
        centerPanel.add(hook);
    }

    const rearPlate = markNamedPart(makeMesh(
        'rear_asset_plate',
        makeRoundedBox(L.panelW * 0.46, 0.11 * S, 0.016 * S, 0.005 * S, 1, sm),
        matSteel
    ));
    rearPlate.position.set(0, L.curtainBotY - 0.026 * S, -0.020 * S);
    centerPanel.add(rearPlate);
    mountSurfaceDecal('rear_plate_decal', rearPlate, matRearPlateDecal, [L.panelW * 0.42, 0.094 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Optional Front Clinical Chart Pocket & Sanitizer Caddy (Structure Knob)
    if (hasChartPocket) {
        makeStrutBetween(
            'front_caddy_bar',
            [-centerHalfW, L.railMidY, 0.042 * S], [centerHalfW, L.railMidY, 0.042 * S],
            0.009 * S, matSteel, { parent: centerPanel, embed: 0.010 * S, radialSeg: 8 }
        );
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `front_bar_clamp_${sx > 0 ? 'l' : 'r'}`,
                [sx * centerHalfW, L.railMidY, 0], [sx * centerHalfW, L.railMidY, 0.042 * S],
                0.011 * S, matSteel, { parent: centerPanel, embed: 0.010 * S, radialSeg: 8 }
            );
        }

        const pocketX = -L.panelW * 0.12;
        const pocketW = 0.25 * S;
        const pocketH = 0.20 * S;
        const pocketD = 0.056 * S;
        const caddyMesh = markNamedPart(makeMesh(
            'chart_pocket_caddy',
            makeRecessedPanel(pocketW, pocketH, pocketD, 0.014 * S, pocketH * 0.82, 0.006 * S, { upAxis: '+y' }),
            matAccent
        ));
        caddyMesh.position.set(pocketX, L.railMidY - 0.04 * S, 0.068 * S);
        centerPanel.add(caddyMesh);

        const boardMesh = makeMesh(
            'patient_clipboard',
            makeRoundedBox(0.19 * S, 0.26 * S, 0.010 * S, 0.004 * S, 1, sm),
            matRubber
        );
        boardMesh.position.set(pocketX, L.railMidY + 0.048 * S, 0.068 * S);
        boardMesh.rotation.set(-0.08, 0, 0.04);
        centerPanel.add(boardMesh);

        const paperMesh = makeMesh(
            'patient_chart_sheet',
            makeRoundedBox(0.172 * S, 0.235 * S, 0.006 * S, 0.002 * S, 1, sm),
            matPaper
        );
        paperMesh.position.set(0, -0.006 * S, 0.007 * S);
        boardMesh.add(paperMesh);

        mountSurfaceDecal('patient_chart_decal', paperMesh, matChartDecal, [0.162 * S, 0.222 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        const clipMesh = makeMesh(
            'clipboard_metal_clip',
            makeRoundedBox(0.072 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, sm),
            matSteel
        );
        clipMesh.position.set(0, 0.118 * S, 0.010 * S);
        boardMesh.add(clipMesh);

        // Sanitizer Pump Bottle in Cradle
        const sanX = L.panelW * 0.24;
        const cradle = makeMesh(
            'sanitizer_cradle',
            makeRecessedPanel(0.086 * S, 0.082 * S, 0.084 * S, 0.010 * S, 0.066 * S, 0.005 * S, { upAxis: '+y' }),
            matFrame
        );
        cradle.position.set(sanX, L.railMidY - 0.012 * S, 0.076 * S);
        centerPanel.add(cradle);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.016 * S],
            [0.032 * S, 0.105 * S], [0.018 * S, 0.128 * S], [0.016 * S, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const bottle = makeMesh('sanitizer_bottle', bottleGeo, matBottle);
        bottle.position.set(sanX, L.railMidY - 0.038 * S, 0.076 * S);
        const pumpCollar = makeMesh(
            'sanitizer_pump_cap',
            makeRoundedBox(0.030 * S, 0.020 * S, 0.030 * S, 0.006 * S, 1, sm),
            matAccent
        );
        pumpCollar.position.set(sanX, L.railMidY + 0.114 * S, 0.076 * S);
        const pumpSpout = makeMesh(
            'sanitizer_pump_nozzle',
            makeRoundedBox(0.014 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, sm),
            matFrame
        );
        pumpSpout.position.set(sanX, L.railMidY + 0.128 * S, 0.092 * S);
        centerPanel.add(bottle, pumpCollar, pumpSpout);
        bottleGeo.dispose();
    }

    // ---- 2. Hinged Left Wing (+X Side -> door_l_pivot) ----
    const hingeLX = L.centerX + L.panelW * 0.5 + L.hingeGap * 0.5;
    buildBarrelHinges('hinge_l', animGroup, hingeLX, 1);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeLX, 0, 0], {
        role: 'wing_fold_left', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-115, 115] }, defaultOpenRatio: foldAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    buildScreenPanel('wing_l', doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5, {
        casterLeft: true,
        casterRight: false,
        grabHandleSide: 'l'
    });

    // ---- 3. Optional Hinged Right Wing (-X Side -> door_r_pivot, 3-Panel Mode) ----
    let doorROff = null;
    if (isThreePanel) {
        const hingeRX = L.centerX - L.panelW * 0.5 - L.hingeGap * 0.5;
        buildBarrelHinges('hinge_r', animGroup, hingeRX, -1);

        const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeRX, 0, 0], {
            role: 'wing_fold_right', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-115, 115] }, defaultOpenRatio: foldAmount
        }));
        doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
        buildScreenPanel('wing_r', doorROff, -(L.panelW * 0.5 + L.hingeGap * 0.5), {
            casterLeft: false,
            casterRight: true,
            grabHandleSide: 'r'
        });
    }

    wheelGeo.dispose();
    hubGeo.dispose();
    stemGeo.dispose();
    grommetGeo.dispose();
    hingeBarrelGeo.dispose();

    // ---- Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [L.centerX, L.screenH + 0.095 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('slot_1', animGroup, [L.centerX, L.railMidY + 0.05 * S, 0.075 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [L.centerX, L.rearRailY - 0.04 * S, -0.068 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(centerPanel, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_screen_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    if (doorROff) {
        addAutoCollider(doorROff, { name: 'col_screen_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}